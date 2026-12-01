/*! dom-to-image-more 26-04-2023 */
!function(u){"use strict";const f=function(){let e=0;return{escape:function(e){return e.replace(/([.*+?^${}()|[]\/\\])/g,"\\$1")},isDataUrl:function(e){return-1!==e.search(/^(data:)/)},canvasToBlob:function(t){if(t.toBlob)return new Promise(function(e){t.toBlob(e)});return function(r){return new Promise(function(e){var t=s(r.toDataURL().split(",")[1]),n=t.length,o=new Uint8Array(n);for(let e=0;e<n;e++)o[e]=t.charCodeAt(e);e(new Blob([o],{type:"image/png"}))})}(t)},resolveUrl:function(e,t){var n=document.implementation.createHTMLDocument(),o=n.createElement("base"),r=(n.head.appendChild(o),n.createElement("a"));return n.body.appendChild(r),o.href=t,r.href=e,r.href},getAndEncode:function(u){let e=c.impl.urlCache.find(function(e){return e.url===u});e||(e={url:u,promise:null},c.impl.urlCache.push(e));null===e.promise&&(c.impl.options.cacheBust&&(u+=(/\?/.test(u)?"&":"?")+(new Date).getTime()),e.promise=new Promise(function(t){const e=c.impl.options.httpTimeout,n=new XMLHttpRequest;n.onreadystatechange=function(){if(4===n.readyState)if(200!==n.status)o?t(o):i(`cannot fetch resource: ${u}, status: `+n.status);else{const e=new FileReader;e.onloadend=function(){t(e.result)},e.readAsDataURL(n.response)}},n.ontimeout=function(){o?t(o):i(`timeout of ${e}ms occured while fetching resource: `+u)},n.responseType="blob",n.timeout=e,c.impl.options.useCredentials&&(n.withCredentials=!0),n.open("GET",u,!0),n.send();let o;var r;function i(e){console.error(e),t("")}c.impl.options.imagePlaceholder&&(r=c.impl.options.imagePlaceholder.split(/,/))&&r[1]&&(o=r[1])}));return e.promise},uid:function(){return"u"+("0000"+(Math.random()*Math.pow(36,4)<<0).toString(36)).slice(-4)+e++},delay:function(n){return function(t){return new Promise(function(e){setTimeout(function(){e(t)},n)})}},asArray:function(t){var n=[],o=t.length;for(let e=0;e<o;e++)n.push(t[e]);return n},escapeXhtml:function(e){return e.replace(/%/g,"%25").replace(/#/g,"%23").replace(/\n/g,"%0A")},makeImage:function(o){return"data:,"!==o?new Promise(function(e,t){const n=new Image;c.impl.options.useCredentials&&(n.crossOrigin="use-credentials"),n.onload=function(){window&&window.requestAnimationFrame?window.requestAnimationFrame(function(){e(n)}):e(n)},n.onerror=t,n.src=o}):Promise.resolve()},width:function(e){var t=i(e,"width");if(!isNaN(t))return t;var t=i(e,"border-left-width"),n=i(e,"border-right-width");return e.scrollWidth+t+n},height:function(e){var t=i(e,"height");if(!isNaN(t))return t;var t=i(e,"border-top-width"),n=i(e,"border-bottom-width");return e.scrollHeight+t+n},getWindow:t,isElement:r,isElementHostForOpenShadowRoot:function(e){return r(e)&&null!==e.shadowRoot},isShadowRoot:n,isInShadowRoot:o,isHTMLElement:function(e){return e instanceof t(e).HTMLElement},isHTMLCanvasElement:function(e){return e instanceof t(e).HTMLCanvasElement},isHTMLInputElement:function(e){return e instanceof t(e).HTMLInputElement},isHTMLImageElement:function(e){return e instanceof t(e).HTMLImageElement},isHTMLLinkElement:function(e){return e instanceof t(e).HTMLLinkElement},isHTMLScriptElement:function(e){return e instanceof t(e).HTMLScriptElement},isHTMLStyleElement:function(e){return e instanceof t(e).HTMLStyleElement},isHTMLTextAreaElement:function(e){return e instanceof t(e).HTMLTextAreaElement},isShadowSlotElement:function(e){return o(e)&&e instanceof t(e).HTMLSlotElement},isSVGElement:function(e){return e instanceof t(e).SVGElement},isSVGRectElement:function(e){return e instanceof t(e).SVGRectElement},isDimensionMissing:function(e){return isNaN(e)||e<=0}};function t(e){e=e?e.ownerDocument:void 0;return(e?e.defaultView:void 0)||u||window}function n(e){return e instanceof t(e).ShadowRoot}function o(e){return null!==e&&Object.prototype.hasOwnProperty.call(e,"getRootNode")&&n(e.getRootNode())}function r(e){return e instanceof t(e).Element}function i(t,n){if(t.nodeType===a){let e=h(t).getPropertyValue(n);if("px"===e.slice(-2))return e=e.slice(0,-2),parseFloat(e)}return NaN}}(),r=function(){const o=/url\(['"]?([^'"]+?)['"]?\)/g;return{inlineAll:function(t,o,r){if(!e(t))return Promise.resolve(t);return Promise.resolve(t).then(n).then(function(e){let n=Promise.resolve(t);return e.forEach(function(t){n=n.then(function(e){return i(e,t,o,r)})}),n})},shouldProcess:e,impl:{readUrls:n,inline:i}};function e(e){return-1!==e.search(o)}function n(e){for(var t,n=[];null!==(t=o.exec(e));)n.push(t[1]);return n.filter(function(e){return!f.isDataUrl(e)})}function i(n,o,t,e){return Promise.resolve(o).then(function(e){return t?f.resolveUrl(e,t):e}).then(e||f.getAndEncode).then(function(e){return n.replace((t=o,new RegExp(`(url\\(['"]?)(${f.escape(t)})(['"]?\\))`,"g")),`$1${e}$3`);var t})}}(),e={resolveAll:function(){return t().then(function(e){return Promise.all(e.map(function(e){return e.resolve()}))}).then(function(e){return e.join("\n")})},impl:{readAll:t}};function t(){return Promise.resolve(f.asArray(document.styleSheets)).then(function(e){const n=[];return e.forEach(function(t){if(Object.prototype.hasOwnProperty.call(Object.getPrototypeOf(t),"cssRules"))try{f.asArray(t.cssRules||[]).forEach(n.push.bind(n))}catch(e){console.error("domtoimage: Error while reading CSS rules from "+t.href,e.toString())}}),n}).then(function(e){return e.filter(function(e){return e.type===CSSRule.FONT_FACE_RULE}).filter(function(e){return r.shouldProcess(e.style.getPropertyValue("src"))})}).then(function(e){return e.map(t)});function t(t){return{resolve:function(){var e=(t.parentStyleSheet||{}).href;return r.inlineAll(t.cssText,e)},src:function(){return t.style.getPropertyValue("src")}}}}const n={inlineAll:function t(e){if(!f.isElement(e))return Promise.resolve(e);return n(e).then(function(){return f.isHTMLImageElement(e)?o(e).inline():Promise.all(f.asArray(e.childNodes).map(function(e){return t(e)}))});function n(o){const e=["background","background-image"],t=e.map(function(t){const e=o.style.getPropertyValue(t),n=o.style.getPropertyPriority(t);return e?r.inlineAll(e).then(function(e){o.style.setProperty(t,e,n)}):Promise.resolve()});return Promise.all(t).then(function(){return o})}},impl:{newImage:o}};function o(n){return{inline:function(e){if(f.isDataUrl(n.src))return Promise.resolve();return Promise.resolve(n.src).then(e||f.getAndEncode).then(function(t){return new Promise(function(e){n.onload=e,n.onerror=e,n.src=t})})}}}const l={copyDefaultStyles:!0,imagePlaceholder:void 0,cacheBust:!1,useCredentials:!1,httpTimeout:3e4,styleCaching:"strict"},c={toSvg:m,toPng:function(e,t){return i(e,t).then(function(e){return e.toDataURL()})},toJpeg:function(e,t){return i(e,t).then(function(e){return e.toDataURL("image/jpeg",(t?t.quality:void 0)||1)})},toBlob:function(e,t){return i(e,t).then(f.canvasToBlob)},toPixelData:function(t,e){return i(t,e).then(function(e){return e.getContext("2d").getImageData(0,0,f.width(t),f.height(t)).data})},toCanvas:i,impl:{fontFaces:e,images:n,util:f,inliner:r,urlCache:[],options:{}}},a=("object"==typeof exports&&"object"==typeof module?module.exports=c:u.domtoimage=c,("undefined"!=typeof Node?Node.ELEMENT_NODE:void 0)||1),h=(void 0!==u?u.getComputedStyle:void 0)||("undefined"!=typeof window?window.getComputedStyle:void 0)||globalThis.getComputedStyle,s=(void 0!==u?u.atob:void 0)||("undefined"!=typeof window?window.atob:void 0)||globalThis.atob;function m(e,r){const t=c.impl.util.getWindow(e);var n=r=r||{};void 0===n.copyDefaultStyles?c.impl.options.copyDefaultStyles=l.copyDefaultStyles:c.impl.options.copyDefaultStyles=n.copyDefaultStyles,void 0===n.imagePlaceholder?c.impl.options.imagePlaceholder=l.imagePlaceholder:c.impl.options.imagePlaceholder=n.imagePlaceholder,void 0===n.cacheBust?c.impl.options.cacheBust=l.cacheBust:c.impl.options.cacheBust=n.cacheBust,void 0===n.useCredentials?c.impl.options.useCredentials=l.useCredentials:c.impl.options.useCredentials=n.useCredentials,void 0===n.httpTimeout?c.impl.options.httpTimeout=l.httpTimeout:c.impl.options.httpTimeout=n.httpTimeout,void 0===n.styleCaching?c.impl.options.styleCaching=l.styleCaching:c.impl.options.styleCaching=n.styleCaching;let i=[];return Promise.resolve(e).then(function(e){if(e.nodeType===a)return e;var t=e,n=e.parentNode,o=document.createElement("span");return n.replaceChild(o,t),o.append(e),i.push({parent:n,child:t,wrapper:o}),o}).then(function(e){return function l(t,a,r,s){const e=a.filter;if(t===d||f.isHTMLScriptElement(t)||f.isHTMLStyleElement(t)||f.isHTMLLinkElement(t)||null!==r&&e&&!e(t))return Promise.resolve();return Promise.resolve(t).then(n).then(function(e){return i(e,o(t))}).then(function(e){return u(e,t)});function n(e){return f.isHTMLCanvasElement(e)?f.makeImage(e.toDataURL()):e.cloneNode(!1)}function o(e){return f.isElementHostForOpenShadowRoot(e)?e.shadowRoot:e}function i(t,e){const n=i(e);let o=Promise.resolve();if(0!==n.length){const u=h(r(e));f.asArray(n).forEach(function(e){o=o.then(function(){return l(e,a,u,s).then(function(e){e&&t.appendChild(e)})})})}return o.then(function(){return t});function r(e){return f.isShadowRoot(e)?e.host:e}function i(e){return f.isShadowSlotElement(e)?e.assignedNodes():e.childNodes}}function u(s,c){return!f.isElement(s)||f.isShadowSlotElement(c)?Promise.resolve(s):Promise.resolve().then(e).then(t).then(n).then(o).then(function(){return s});function e(){function o(e,t){t.font=e.font,t.fontFamily=e.fontFamily,t.fontFeatureSettings=e.fontFeatureSettings,t.fontKerning=e.fontKerning,t.fontSize=e.fontSize,t.fontStretch=e.fontStretch,t.fontStyle=e.fontStyle,t.fontVariant=e.fontVariant,t.fontVariantCaps=e.fontVariantCaps,t.fontVariantEastAsian=e.fontVariantEastAsian,t.fontVariantLigatures=e.fontVariantLigatures,t.fontVariantNumeric=e.fontVariantNumeric,t.fontVariationSettings=e.fontVariationSettings,t.fontWeight=e.fontWeight}function e(e,t){const n=h(e);n.cssText?(t.style.cssText=n.cssText,o(n,t.style)):(y(a,e,n,r,t),null===r&&(["inset-block","inset-block-start","inset-block-end"].forEach(e=>t.style.removeProperty(e)),["left","right","top","bottom"].forEach(e=>{t.style.getPropertyValue(e)&&t.style.setProperty(e,"0px")})))}e(c,s)}function t(){const l=f.uid();function t(r){const i=h(c,r),u=i.getPropertyValue("content");if(""!==u&&"none"!==u){const t=s.getAttribute("class")||"",n=(s.setAttribute("class",t+" "+l),document.createElement("style"));function e(){const e=`.${l}:`+r,t=(i.cssText?n:o)();return document.createTextNode(e+`{${t}}`);function n(){return`${i.cssText} content: ${u};`}function o(){const e=f.asArray(i).map(t).join("; ");return e+";";function t(e){const t=i.getPropertyValue(e),n=i.getPropertyPriority(e)?" !important":"";return e+": "+t+n}}}n.appendChild(e()),s.appendChild(n)}}[":before",":after"].forEach(function(e){t(e)})}function n(){f.isHTMLTextAreaElement(c)&&(s.innerHTML=c.value),f.isHTMLInputElement(c)&&s.setAttribute("value",c.value)}function o(){f.isSVGElement(s)&&(s.setAttribute("xmlns","http://www.w3.org/2000/svg"),f.isSVGRectElement(s))&&["width","height"].forEach(function(e){const t=s.getAttribute(e);t&&s.style.setProperty(e,t)})}}}(e,r,null,t)}).then(p).then(g).then(function(t){r.bgcolor&&(t.style.backgroundColor=r.bgcolor);r.width&&(t.style.width=r.width+"px");r.height&&(t.style.height=r.height+"px");r.style&&Object.keys(r.style).forEach(function(e){t.style[e]=r.style[e]});let e=null;"function"==typeof r.onclone&&(e=r.onclone(t));return Promise.resolve(e).then(function(){return t})}).then(function(e){let n=r.width||f.width(e),o=r.height||f.height(e);return Promise.resolve(e).then(function(e){return e.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),(new XMLSerializer).serializeToString(e)}).then(f.escapeXhtml).then(function(e){var t=(f.isDimensionMissing(n)?' width="100%"':` width="${n}"`)+(f.isDimensionMissing(o)?' height="100%"':` height="${o}"`);return`<svg xmlns="http://www.w3.org/2000/svg"${(f.isDimensionMissing(n)?"":` width="${n}"`)+(f.isDimensionMissing(o)?"":` height="${o}"`)}><foreignObject${t}>${e}</foreignObject></svg>`}).then(function(e){return"data:image/svg+xml;charset=utf-8,"+e})}).then(function(e){for(;0<i.length;){var t=i.pop();t.parent.replaceChild(t.child,t.wrapper)}return e}).then(function(e){return c.impl.urlCache=[],function(){d&&(document.body.removeChild(d),d=null);w&&clearTimeout(w);w=setTimeout(()=>{w=null,E={}},2e4)}(),e})}function i(r,i){return m(r,i=i||{}).then(f.makeImage).then(function(e){var t="number"!=typeof i.scale?1:i.scale,n=function(e,t){let n=i.width||f.width(e),o=i.height||f.height(e);f.isDimensionMissing(n)&&(n=f.isDimensionMissing(o)?300:2*o);f.isDimensionMissing(o)&&(o=n/2);e=document.createElement("canvas");e.width=n*t,e.height=o*t,i.bgcolor&&((t=e.getContext("2d")).fillStyle=i.bgcolor,t.fillRect(0,0,e.width,e.height));return e}(r,t),o=n.getContext("2d");return o.msImageSmoothingEnabled=!1,o.imageSmoothingEnabled=!1,e&&(o.scale(t,t),o.drawImage(e,0,0)),n})}let d=null;function p(n){return e.resolveAll().then(function(e){var t;return""!==e&&(t=document.createElement("style"),n.appendChild(t),t.appendChild(document.createTextNode(e))),n})}function g(e){return n.inlineAll(e).then(function(){return e})}function y(e,t,i,u,n){const l=c.impl.options.copyDefaultStyles?function(t,e){var e=function(e){var t=[];do{if(e.nodeType===a){var n=e.tagName;if(t.push(n),v.includes(n))break}}while(e=e.parentNode,e);return t}(e),n=function(e){return("relaxed"!==t.styleCaching?e:e.filter((e,t,n)=>0===t||t===n.length-1)).join(">")}(e);if(E[n])return E[n];var o=function(){if(d)return d.contentWindow;var e=document.characterSet||"UTF-8",t=document.doctype,t=t?(`<!DOCTYPE ${n(t.name)} ${n(t.publicId)} `+n(t.systemId)).trim()+">":"";return(d=document.createElement("iframe")).id="domtoimage-sandbox-"+f.uid(),d.style.visibility="hidden",d.style.position="fixed",document.body.appendChild(d),function(e,t,n,o){try{return e.contentWindow.document.write(t+`<html><head><meta charset='${n}'><title>${o}</title></head><body></body></html>`),e.contentWindow}catch(e){}var r=document.createElement("meta");r.setAttribute("charset",n);try{var i=document.implementation.createHTMLDocument(o),u=(i.head.appendChild(r),t+i.documentElement.outerHTML);return e.setAttribute("srcdoc",u),e.contentWindow}catch(e){}return e.contentDocument.head.appendChild(r),e.contentDocument.title=o,e.contentWindow}(d,t,e,"domtoimage-sandbox");function n(e){var t;return e?((t=document.createElement("div")).innerText=e,t.innerHTML):""}}(),e=function(e,t){let n=e.body;do{var o=t.pop(),o=e.createElement(o);n.appendChild(o),n=o}while(0<t.length);return n.textContent="​",n}(o.document,e),o=function(e,t){const n={},o=e.getComputedStyle(t);return f.asArray(o).forEach(function(e){n[e]="width"===e||"height"===e?"auto":o.getPropertyValue(e)}),n}(o,e);return function(e){do{var t=e.parentElement;null!==t&&t.removeChild(e),e=t}while(e&&"BODY"!==e.tagName)}(e),E[n]=o}(e,t):{},s=n.style;f.asArray(i).forEach(function(e){var t,n=i.getPropertyValue(e),o=l[e],r=u?u.getPropertyValue(e):void 0;(n!==o||u&&n!==r)&&(o=i.getPropertyPriority(e),r=s,n=n,o=o,t=0<=["background-clip"].indexOf(e=e),o?(r.setProperty(e,n,o),t&&r.setProperty("-webkit-"+e,n,o)):(r.setProperty(e,n),t&&r.setProperty("-webkit-"+e,n)))})}let w=null,E={};const v=["ADDRESS","ARTICLE","ASIDE","BLOCKQUOTE","DETAILS","DIALOG","DD","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","LI","MAIN","NAV","OL","P","PRE","SECTION","SVG","TABLE","UL","math","svg","BODY","HEAD","HTML"]}(this);
//# sourceMappingURL=dom-to-image-more.min.js.map

const spotfixStorage = (() => {
    const memory = new Map();
    let storage = null;

    try {
        storage = window.localStorage;
    } catch (error) {
        storage = null;
    }

    return {
        getItem(key) {
            if (memory.has(key)) {
                return memory.get(key);
            }
            try {
                return storage.getItem(key);
            } catch (error) {
                return null;
            }
        },

        setItem(key, value) {
            try {
                storage.setItem(key, value);
                memory.delete(key);
            } catch (error) {
                memory.set(key, String(value));
            }
        },

        removeItem(key) {
            memory.delete(key);
            try {
                storage.removeItem(key);
            } catch (error) {
            }
        },
    };
})();

const SPOTFIX_INDEXED_DB_NAME = 'spotfix-localDB';
const spotfixIndexedDBVersion = 2;

const SPOTFIX_TABLE_USERS = 'users';
const SPOTFIX_TABLE_TASKS = 'tasks';
const SPOTFIX_TABLE_COMMENTS = 'comments';
const SPOTFIX_TABLE_ATTACHMENT = 'attachment';

const LOCAL_DATA_BASE_TABLE = [
    { name: SPOTFIX_TABLE_USERS, keyPath: 'user_id' },
    { name: SPOTFIX_TABLE_TASKS, keyPath: 'taskId' },
    { name: SPOTFIX_TABLE_COMMENTS, keyPath: 'commentId' },
    { name: SPOTFIX_TABLE_ATTACHMENT, keyPath: 'attachmentId' },
];

const SPOTFIX_LAST_DB_KEY = 'spotfix_last_db_key';

const SPOTFIX_DB_OPEN_TIMEOUT = 3000;
const SPOTFIX_DB_RETRY_DELAY = 30000;

let dbPromise = null;
let dbPromiseKey = null;
let dbFailedAt = 0;
const spotfixMemoryTables = new Map();

function getTableKeyPath(table) {
    return LOCAL_DATA_BASE_TABLE.find((item) => item.name === table)?.keyPath;
}

function getRowsWithKey(table, data) {
    const keyPath = getTableKeyPath(table);
    const rows = Array.isArray(data) ? data : [data];
    return rows.filter((row) => row && row[keyPath] !== undefined && row[keyPath] !== null);
}

function getCurrentMemoryTables() {
    const dbKey = getSpotfixDBKey();
    [...spotfixMemoryTables.keys()]
        .filter((key) => key !== dbKey)
        .forEach((key) => spotfixMemoryTables.delete(key));
    if (!spotfixMemoryTables.has(dbKey)) {
        spotfixMemoryTables.set(dbKey, new Map());
    }
    return spotfixMemoryTables.get(dbKey);
}

function writeMemoryTable(dbKey, table, rows, isReplace) {
    if (dbKey !== getSpotfixDBKey()) {
        return;
    }
    const tables = getCurrentMemoryTables();
    const keyPath = getTableKeyPath(table);
    const memoryTable = (!isReplace && tables.get(table)) || new Map();
    rows.forEach((row) => memoryTable.set(row[keyPath], row));
    tables.set(table, memoryTable);
}

function getSpotfixDBKey() {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    const projectToken = spotfixStorage.getItem('spotfix_project_token');

    if (sessionId) return `session:${sessionId}`;
    if (projectToken) return `project:${projectToken}`;

    return null;
}

function getDBNameByKey(dbKey) {
    return `${SPOTFIX_INDEXED_DB_NAME}_${dbKey}`;
}

function openIndexedDB(name, version) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('IndexedDB open timeout')), SPOTFIX_DB_OPEN_TIMEOUT);
        const request = indexedDB.open(name, version);

        request.onupgradeneeded = (e) => {
            const db = e.target.result;

            LOCAL_DATA_BASE_TABLE.forEach((item) => {
                if (!db.objectStoreNames.contains(item.name)) {
                    const store = db.createObjectStore(item.name, {
                        keyPath: item.keyPath,
                    });

                    if (item.name === SPOTFIX_TABLE_COMMENTS) {
                        store.createIndex('taskId', 'taskId');
                    }
                    if (item.name === SPOTFIX_TABLE_TASKS) {
                        store.createIndex('userId', 'userId');
                    }
                }
            });
        };

        request.onsuccess = () => {
            clearTimeout(timer);
            const db = request.result;
            db.onclose = () => {
                dbPromise = null;
            };
            db.onversionchange = () => {
                db.close();
                dbPromise = null;
            };
            resolve(db);
        };
        request.onerror = () => {
            clearTimeout(timer);
            reject(request.error);
        };
    });
}

function getDB() {
    const dbKey = getSpotfixDBKey();
    if (dbPromise && dbPromiseKey !== dbKey) {
        dbPromise = null;
    }

    if (!dbPromise) {
        if (!dbKey) return null;

        if (Date.now() - dbFailedAt < SPOTFIX_DB_RETRY_DELAY) {
            return Promise.reject(new Error('IndexedDB is unavailable'));
        }

        dbPromiseKey = dbKey;
        dbPromise = openIndexedDB(
            getDBNameByKey(dbKey),
            spotfixIndexedDBVersion
        ).catch((error) => {
            dbPromise = null;
            dbFailedAt = Date.now();
            throw error;
        });
    }
    return dbPromise;
}

async function deleteDBByKey(dbKey) {
    return new Promise((resolve) => {
        const req = indexedDB.deleteDatabase(getDBNameByKey(dbKey));
        req.onsuccess = () => resolve();
        req.onerror = () => resolve();
        req.onblocked = () => resolve();
    });
}

const spotfixIndexedDB = {
    init: async () => {
        const currentKey = getSpotfixDBKey();

        if (!currentKey) {
            return { needInit: false };
        }

        const lastKey = spotfixStorage.getItem(SPOTFIX_LAST_DB_KEY);

        try {
            if (lastKey && lastKey !== currentKey) {
                await deleteDBByKey(lastKey);
            }

            spotfixStorage.setItem(SPOTFIX_LAST_DB_KEY, currentKey);

            dbPromise = null;
            await getDB();
        } catch (error) {
            console.error('SpotFix IndexedDB init error:', error);
        }

        return { needInit: true };
    },

    withStore: async (table, mode = 'readwrite', callback, isRetry = false, dbKey = getSpotfixDBKey()) => {
        const db = await getDB();
        if (dbKey !== getSpotfixDBKey()) {
            throw new Error('The session was changed during the database operation');
        }
        if (!db) return;

        let tx;
        try {
            tx = db.transaction(table, mode);
        } catch (error) {
            dbPromise = null;
            if (isRetry) throw error;
            return spotfixIndexedDB.withStore(table, mode, callback, true, dbKey);
        }

        return new Promise((resolve, reject) => {
            const store = tx.objectStore(table);

            const result = callback(store);
            Promise.resolve(result).catch(() => {});

            tx.oncomplete = () => resolve(result);
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
        });
    },

    put: async (table, data) => {
        const dbKey = getSpotfixDBKey();
        const rows = getRowsWithKey(table, data);
        try {
            await spotfixIndexedDB.withStore(table, 'readwrite', (store) => {
                rows.forEach((item) => store.put(item));
            });
            if (getCurrentMemoryTables().has(table)) {
                writeMemoryTable(dbKey, table, rows, false);
            }
        } catch (error) {
            console.error('SpotFix IndexedDB write error:', error);
            if (!getCurrentMemoryTables().has(table)) {
                writeMemoryTable(dbKey, table, await spotfixIndexedDB.getAll(table), false);
            }
            writeMemoryTable(dbKey, table, rows, false);
        }
    },

    delete: async (table, key) => {
        getCurrentMemoryTables().get(table)?.delete(key);
        try {
            await spotfixIndexedDB.withStore(table, 'readwrite', (store) => {
                store.delete(key);
            });
        } catch (error) {
            console.error('SpotFix IndexedDB delete error:', error);
        }
    },

    clearTable: async (table) => {
        getCurrentMemoryTables().delete(table);
        try {
            await spotfixIndexedDB.withStore(table, 'readwrite', (store) =>
                store.clear()
            );
        } catch (error) {
            console.error('SpotFix IndexedDB clear error:', error);
        }
    },

    clearPut: async (table, data) => {
        const dbKey = getSpotfixDBKey();
        const rows = getRowsWithKey(table, data);
        try {
            await spotfixIndexedDB.withStore(table, 'readwrite', (store) => {
                store.clear();
                rows.forEach((item) => store.put(item));
            });
            if (dbKey === getSpotfixDBKey()) {
                getCurrentMemoryTables().delete(table);
            }
        } catch (error) {
            console.error('SpotFix IndexedDB write error:', error);
            writeMemoryTable(dbKey, table, rows, true);
        }
    },

    getAll: async (table, indexName, value) => {
        const memoryTable = getCurrentMemoryTables().get(table);
        if (memoryTable) {
            const memoryRows = [...memoryTable.values()];
            return indexName && value !== undefined
                ? memoryRows.filter((row) => row[indexName] === value)
                : memoryRows;
        }

        try {
            const rows = await spotfixIndexedDB.withStore(table, 'readonly', (store) => {
                return new Promise((resolve, reject) => {
                    const req =
                        indexName && value !== undefined
                            ? store.index(indexName).getAll(value)
                            : store.getAll();

                    req.onsuccess = () => resolve(req.result);
                    req.onerror = () => reject(req.error);
                });
            });
            return rows || [];
        } catch (error) {
            console.error('SpotFix IndexedDB read error:', error);
            return [];
        }
    },

    getTable: async (table) => {
        if (!getSpotfixDBKey()) {
            return [];
        }
        return spotfixIndexedDB.getAll(table);
    },
};

let spotFixCSS = `@font-face{font-family:'SpotFix Inter';font-style:normal;font-weight:400 700;font-display:swap;src:url(data:font/woff2;base64,d09GMgABAAAAAEk8ABUAAAAAh8AAAEjFAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoQBG7JoHIIQP0hWQVKDQT9NVkFSXgZgP1NUQVSBTicmAIJEL2wRCArEGLkNC4I0ADDsDAE2AiQDhGQEIAWGLgeKQwwHG5J/BWPXg9sBo/MpXlgUwcaBgGaERiKEjYPAaF6X/H87TuRqVNs4EFlOh3oGrY62o6fRKUzikUVvpunFDD0tZIJAB0dOEbtYFTlw+ah0TFIxgukY5g7CvXFIODE1HGEliNYQJcaS7GKFtxhSLV3+io/Fvnlwqt/XZ+m7Q+UiwJ0e0g45IZ7Hqd77IMmkgN2kmCaDNAPOgG0PifTsEUCGSC2n7O/D07Z6fxhosWijELFoo3CAoc3ExFhFXAWMTU8vs/eqkx9oW/0bQNms+38jwtuLmtCLSK/TuJoiZCkD7SFKWESi7cbC2EhvuyHEqWk56bJ+EzIB3RjISQso9RHR7231/Le7jpQcCJWSBeGwIcTyi3AUnkvuhA9JI+QZd/4Ngds6EBFQAUUFHBvXxLHBMXEs3DjWBFJBzVw0bdtYalt700LbNpaV2rDIWb1rZWY/vNv+DxOjb2WAt/LrVaSDG+/7RqeBPkWJrEGPHDU3el527za+VIRIqDZKNR08/xx77yP/Av9b5SopCkdpGVxUuh0v3ZlBgey8u5/OV7Ivzlk6sJ1fQNp52BL+ANjauZLXZG1HnAHfXl4JzXY3kUgiXRd55pEGtO23JlWrmwYSBE70XLme+fQ2zfa/lU8H6PWBwgp/XWgPa8A2UKVoUzQr8AjtW8sHsn2w9tGefPAtn2PQXRI5CBVBBUBf2sA/hVYKbZA6goqhROzSpq+wojpF16fP/79mfbZu3XqTrsCZrqmPVJ9ASHLAGlAoqr4FycvNq/DpJDUZyMcZTvcQVNLz/89nXkC3rBsWGI0jcF/4dWJly/Wr1omVfrVffw31eRBju/U4QnDUP9eR6dtkDU4vSi3XQi4hxCHkwmVfuiZUC3Eze7UBKbhPkPSJ1P3h/Ah9+XbK906cMmMlrFmgHGfL2LTAdwDmyDHz33kERwYA8A7wFUouChfBx0eISBBSUkSadESmTIScCqGhQeTIQRQqRGhpETp6RBkTwsqKqFKFqFGDqFOHaNCIaNaMcPAgfPoQQ4YRo8KIWQuIJVHEbiuImBhi3TqOg2iIHUoIggAJglhHQCbgAFOACUAFB0EhwLmv6PqK/GscMIBkqTGpx+62YS+NT+sPupfaYvkypdvmLaUvpd8tpjzqOiL3MX6csk9uTH1Mb8xqzOmAnEAg2BGAD7UFZgJzgfV3q/FL4+vjOhObE2aT8lOGU7bThJm5GfyM2U/bX/K/vE5Z/O93enaWOOt7Rm5OZx61ILyAW4av4FYcc2vrx9avrqPWpTYRm6jfuD/Wfxy2oX+3/uL+qeJv1DHUOgpID0oKpMalZqXWpYCCr8lVHFUcV5xQnFVcV0TpYYyYjPvNA/mAAGEa9l/qe/zi9YfRT2OC8Ykfs3NLq+ubUHhoYhkedc5oHAT1i4cAqGJAgLwOOwQbV0sPqg83VhZRdroSXkDZ1URsCRo0QJADBsdBd8CXkGaX38oSDEFE149u5F8vROo0IPIBSKmBKLGZ7RiwEOBJu9ERaB1F9UoUN8CFNI4/ouVEbRVEXjdzeyFA2t97PeG9iURPO81jwbB/6C6jPzGfMXvdNdfmWlyNK6KTaDrtSpvTGrQMDbfDFZ9XDFe8qLhT23faY7bBVnDyOoVOcgI4jhwTjhaHwEGYWciXyCgyiPTowoum1dRxthIqi2JQPpQ9ZUCFKFJoFfK/ifJVXgk/znBR0sJ99n8sCWljtyoxSK5IU74KAYOxylEGaCeCHb5ZvCLTbQgwN8JdYJUlmrsRe04R+DKDhV50bz3ph2ACEJt6BuH9zbhe+NYWqfPRSrvfhWm/QEk8+cQ3AOga34tmnK5bAyCIZ9x2IPIl+lJm19+MA2zC12iD/5/wNvAAGbuhZMg7QAl2ymegV2XyHtzLXMAhuFZ3Z4oMzkUTLsGJbACsgAORg6Owo16RyV+woZ6dKXZYhQH4GyyquyabMyzTsyZLKuo1S5tzUak93enoJ07N6Pyl5TUUlk8HLEw9gpVi2zYo8UksnJpLEhk9qesxNbWp5ywtbyBJ7WUPTGVGgSyqiGwwR/rRykaELhRhKUQo088yh4f19N38FRmwOQvXWNQTsU7q/hTDe8JY6IKZgVI55UlgCLXlP8tE3fThoaCNPaJkyC3Vsh7AkVxPYRj2RBsaYEvMLZ+krhdPljTA6tPS/GNsJErprSluMNryKdhePhuQTe3Xe3dJZpxIZifKs7plpKkTHeMHtkTdEFJeqC95XR5GAl1SHToVXAbykRVrFhH4u0LM2EVpHonqNRB0Rc8AX4iLT0RMQrqsu/txcgrKif17z1FIS6eEXplyFSoZGJlYValRt3TP3czByYXl5qGfpl9AUIs2XXr06jNk2KiQMeMmTJoSNm+XhRNv73uJOYhCY4mISUhlkNlDTrEpRoOf2mkOnglyf3n/h0hIgDN4bHoWJAgKSFA9JlhoX0vVkCubP6anT8a1lu+T4to6vk+AE6gPfZ2R4Ep4ImH0Droh4NE9GcMT9UiPUz9yrek2PZTr2q9/NhdLKI1Lb7OQmr/oWE4unlb8IgsNuia8ht70q9UfMB2lH80h90gvJC/MY/CT6Uv5zr407Q2j2VUPhfj3fyCk5sUQkKeZml4PpFeW9BoLsgWrnTvzoqvHX3ZX8Z8VRh9HsHmo8l7zRjrZ35tywtdkWS6pka/S6/MA6cGS5LyDhpdV0qT0ICzHyOOkNLyfr348gzr5dPK8HuyRD96T+iTXU1/LO33Admj6TP1n1ZO7+IzuzH5KiH+U+XcNauloL3p0Jztt682XQfDRHEhbwuM0H1Mz0SPHxiSNqmqyQTsP0qjvq8HQyzSG1NKukPIl63jUReFUYVeqjt5scL239VeTYgnPOeztCxdD43pI3R6Yf1HCmT68ROmVbxvWU9UIvnDJxbELSLY/MHy862g96tUxSFSeH5hDXbEw2/4Z/cU/gBMsE841DUOS6MlFEBrGxjOHx2N/Zv1GuKpD7XuQRuT/eCmZ7E3Bv5i+tXkDB0qrI3toKRdbmvheCWvpmz0z/LFHcWBMPnu69Jx+qP3bhLXSl3M7LP1FKf1y3/E8g81jOBrtebgo+6tn7nMG0qllRBvOd1O2lrIehz29f6Fe+irhLX1Rh8HCj+xs36LH+5u+KT+Llz1+tJit28Bs5igH9ae7/iv2h/CT+tY/M+BWC70lPv82LVv6Aio24BO9CBCGwohAJIqiGGJRAsUpAzNBZpspMQ/zsQALpxex61YsDX8WDQbFNDlI7B1HUUpGNHUBMLoLEJ1vMIh9MGhDjGUYawspduAQh+bAInZhC4zYMJ7bAUfgOBTosUUpNnMBgLOFGswWRIpWVEFJiQs8DJCzwWMjdnIHYIID2Mr507ANR7lIY4H7NVbYAtpxJORt6OYxgAx0by0ox4vTNR0HBDKIwv6GdKCL8ffB3Qspz3HfAGjyxTIFMiN35TIE0gLyUOnmCKVrVVKpQ2/9AGgLFBU5AZWiM4MkHo0zbVCSoSKfZN7eoQJZnMIDBaIhPtsukt0gh91GTPDIQouwjSMQUGUT8jDcgYkkX2CVEriVSgKBBUo8AlmUcWuJLBk0BW8ooGVpjo7ZdzuQzePIGEoGxyryXJweAMVCQ5kTt1XUlQUuIqsfMyMUOa0LWGYRdCqheln0Kssywv4BGe1b708vfd0h0o9K92BeVEqsFuVfW4qtqlZ9vlGvVu06dOrSZ8aiiKjlV4joNaHdp9DWRXa6AEtQP72yfjLEGnMIcAZ3YywGzII4UmlV8BhByS5skC7kra1WI46uXQwYy3DsNENr7TOjFhLnrbAy0NMdA63cdNef1sRh1lH9hYDhf8jPL5vzKJzpLw3eapH6zBSw9O2V80uLsj//4RtZRv7dUjwCzVPAMpZpKHPm4ifiiplRq5CkV0AQ8+q/0ss27WEy6FMS1tAyF7GMSF9Wel7fE7SkZLRib0Og/hURu1Ma1aqgLUl21qBEH4II1oFYRpwyhoekQjRb8HDiWUefd/acxV0OLyYZCsfLynKO0+vLy6vmLigQp6amVVv4fC63lDRjOzNTnnfUaFJShEL/3Y7fYJmcqeNwQeKh5xB5dxk4x6tkVmIw6UtWt+nUsrOD29KFZ6tbKzWP3vHNVA64OEc8m3N5GUWewEJfRmdnnn7r0SYTWyZqaHcwLdn4DyTGF3s/nOvBCRZ6sFoQgAAsgDMB1gWogLpkc7aKcCxoFBXcRKpfVlfo1eAkXY8FhrAhU74NReI3saSUObfH/7d/rnDzbGznQO2l4L0Khq+Bm9fiuhkO3AL0raC8E3wPQPMjoP0cVN9C3rcQnkgPCKwEwACQaSkpbod3pt0o6srppnY733L/L/V2OV+er94fNuBcF91o8jCo2eRxZHtWr8mbrD7Nt8VR8lDmEHlEaMRh1GA0bYz0OWxcZozwXX9cblx+3HYyZsL0l9E8ej7jHG6BeV5tqTiDWamrDxT7F+IV9zUz/e7Vw20hwWX7Cz1kskzY864CcMzNdBTEo3rHn83GJF6aGr0IRFQ17/jLlsaQ4fO71v8uFgd+3j0HuDY8jXnnuEbbwL09SDrxeimB/4VsudnajYegb5T/UOsRkn9mP5CPANzO+jKgd/H5XgU4QIUYWBx1+69uklpw3OlcjBCQb574PRAmyhlk/rFiUp8AOwsdxd77UnGEu/9NkGW7Ex+6ZPMPXTT3HbpgBqx5+RUsKWonJaWHzkrFyhkOoT3N9FmBSR1SCiK+jZ+1+F7gTpyjFOn2LWy2Wk2X2ZpfqIO3w73QomNqd0kLgffW9nK4SGOB0GPLyS33lCIp4U4E/dJyLaiG6j0/6/B3jb/BjyeIDXmHPL247S3RZ8sbctYd6K7/FxdwmIWOlITLju8glIiDk4KKC0tOSmN7pYCWDT5qzYH2ZCtke5bdeU2hAYO5O0K3Xz52/wtbTauiFdZgRp3Z1QgZybjIq0vT9HLH+E3NigebFyNZJl+93KPmNBt2NCUEaEchZHvUL9QQap7X/OlIiBHQ2kyNt1pZA/t1mZO6CvPwX1ugbqjKooVv2pJpJ2E56KRm9UHJ8muAyqm4AiSfp5XegLlTI4R83VRf5+1RhNDVjwZBN3+fJgJyg6kPdzKykyHKNdQ0qElFKFMYNZmipRQrDhORKZHZzxjoMUVEoZB8EAvoOhw4UE+JQ6ff+AVPkBAqIBEoI3qI9islkuNbo2jjGbkzOpjsP7gh2iCEjqIN0dGtW6QNRRBLYXRpU5KIWCQPITuKDRviDXLDfiETqwVhdzJiXxSHYTC+qrj+uEooV6v1Yv1KSZygp3iugWpiolVHZaDK9xYFQm6SQmTG2RQ0Ug0VcNPTfpnwuUXAqQeEVYkaVL+QWBX8C30P/gbHz8yOM2r/tir/lHLaQhv22a4q1N6AXy+b07DugvLJNim8E3MxR9Z5G/P83JV2hX6XHakjDhXKDxdWjX9OZReD8eyduptFxAXOqBAJZ3Z1cx0jZLhdZQ2FLG/vq3R2T8thu+gB5I6gTcXc8Z7mpmxNqX3f4MpHczEsTsDrqnD+0XEcwJb0SeGETwD87W5A+al2kZjvfjadNjRhFrHaXKcL7Zfi75VqVSuYezciQz2uiSvdK5VPDlrlsAQf70SOHbS5kVun6HW6v9biFDuV8ffv1ml+Mbnq/KgtjGhj1Qrt2kQshjqNTwTu9e4viHnz1aPVu+fWzSAI6QmKVTAtvCOlsfdn94W5ZdKwBPtny/fpt5+md1QGJbcGiTQu59uQFc+k988IcqzUsVfUC7ng1KXOKnh3hmccGR7DOBbHcXPqkKVj+atDhErJ9ikAvh4jOdDtG46BH0PG7bnyjg6TmBH1PMK14hko52b5FRWNVtlsxTPlaa7YeOsaT+IUVbG9ttyo7fv0p9vmPqHWAKdMbVMsykj9WKW4GEC9u/U7n70amKlew+c3Hvs0A3HGHvmJ14pDU5fiz3p2TN00T9kZnvSdaTOJ9gLfx1bXOiTYKe6nmmuRM79MrKg/12stYgiSzJuXRi5yQ7aCquyWpPtq2TX8xD579Kl0aMqpRtFpsNzIt+KcjH8wnpEbxBIMKHvfru1QQ8NUac79M7ED+BVq0bTAD0iWKP5aIAoR8ijRy2N5QgaDNvqj9Z/UNFpwoHAgIzeMC6WxSGG/q0FR6mOAdUozPEG9/1W0MBQZvbrPHliJX+DTs/MaTy2UM2eehsNx3eNQd38+Ak+bVOTjaS2YgMKoYnwL02UtG2iRZYtqM56Z5jEeOK/HEzw5RePUodEhQuT4UUA2zv09QtAaDH2YtURFSinkgB2/k/VRQP2Wa5I6pJBOOIKUH7ghmykCoU9bSRaFOZUMgsOmgBiui/eXyHb69Op2y4EN3jlEHHpTLU64a2LE3TTJPtmEYGDA+ujJvnWcZP00K0/34VYiZtyZK74ecQiPQbEEij+CBNipQyr5C5AsOrXKJAyfK7yQ5DsafvbYTuXviYaWh4uGoVAKWnq3RCEcBAMzMRco+QhzN4QA2Lkc0EgLgQpj3YxD3Xf9Q2GFRbJlGi0elwsp/5GC3kcxuAk9vagwhiTeTWGxcm39Lt6t2PsYytUUFfVuKUT0tsFHoa4bXbQuinzD7mYIewOBiPIhKSY5yejREAyoQALNVNs1gDh4TakOUIo+MszCjHB0hA0U4FAzsGvgXw0KsN626hMDDmzWBRTdv616oO0zG6NMiaGwHdJCdFdbP3uvaYlpMb9/OTGAvOLD0BdVl6FB3IOCxf60VfO76mb9PptEL5xpgcvJ838toAsIR7HHnqV9ciMzxqkiy4MigXYL1YdEnirMSbr5OcUVd4FxZS831suLWe8Vk9Lm7ldp75XnHVvD5fkAo/NS/To97fTZuXa6zu3+3EGqlpXWhcvjY2i0/CxfrqZHzUgtE97PZ8FHargeXK0sH1oBxosvmZt28yR70LEHJg0XX00fv3h8dfjipySfg+bwn5ueR58H+DVDV18mAvlzH23MDPtV+9XtacrP0+Z1Wnyt4fWZas9ytMwvnQPKcer5KnkDOmMqOeoFKon3ZM50YgA32hdoAOLQSigXjZU5GzTpcTQz30m9CzRLqwUOkdL0qgxbCO6SeOgWhAMpMw4EwUbgwQAt2LGIPqEsNVdmdLtHRbjKA7/DgBvl7zWAbIscQwTLaQR485zzE0gTtwXADG5Ah9TB9mvfbqfPzTJPu4d/lTtcw4LzB0i1SW7NSC3LGSFh+GE/+DtXBKzvPnC5GSPf2M7UCzFFzX6UhtBQSn2Lb7E54G7CScRTs8miXkTFA5HA2IxWckhiGzWq2NfdL4xr5St906Q+tE/u7mfV3plJVu/7nkzfEMrpFcvoLuLGtNj7Zrj6xDA4ZMZ+rf4Wi+rIoKaUMtaDpVyArym7mHTxHeBufCBbQ93qfGqjarzil2EbQxfbaJOIfyqZNPuYk4fmk82IaqBMgzrO/TOs9LhVqHHonPYnk1DrcD68FITGqTrlfNEQGPvR9mpl07Ryvfcb0EiCz53/pYkDw8S0Tt/Ew1kxXsUs58Mq3sh4Mab4PW24xzQm2dTHL9fY1VOm01InkZd31ZBu2STL8aUfq/5+vVVMozuAa+FwImG3t1uF89FODykGJhS1lyKSo+HkSbG28U7WBNP41slmtlDnVTZssrnVv1m7yCc4T8a906jX2M2VHCFvkdNc4HI3J8vlTnN+jmWUgru5sdedDiNpT3pBcQBPB6ziT/9qZkE6O8uFx/e1hnVaN1QFfjjqldAqFGiR5dxeG5OY2BzndSIisSK480hokmM6yZvmftmQGFjOvuUG/I+f6ALC0a5qJZMjdyrZue2RjN6mx93/VdbwCv3YLh5c8Nuuwpk4+H1JLNDdiNzR1VGxr1otwaPih8z9fX1NPTjB6GIA5ADDfwWkehzi+Waqn1fxcQsNNFs7POUp2NVOttDUc2/L5eW73MnKduHzCnKN/0cFjp8CcLjhppS+UzjbLbPh/Z4S6PUbxULvGxvSKt1dIg3Q7RY6qQ05rvzCApfehsy05D3Jrj0VFW53G9IAcWH+Dcf8alx0uxY+ghOcUFgf72LtRwuQvK17SG3fwaKY9L29AcX5bc4JJQSf09rpabEZCZwIV/swz1iZi5qH1HgH8+OyWh+HALWnCuxuSxiqHzUL9OFpOzF0nFx55oGNo69OZ3C7Ct+e2UrwpzVoUaK1KC4NZv7ntqC7X/+oemaYmJuXrK9SpGxXwqO5g6Rk0+fy0Y7y0eQX6kkLBx8qdgurDDDymOa+Ri7ioHtqjJiyUYrraJRe92SZ9c4zev5YUurd6triR2PpBcHnAg6eauaWn+IeDACWTSavOl/BT154Cbibqq10wmGmDKWkmLVp/RQ7ZZJ/rncDr5j5jxJFOTEtwbEivRA7pi/h/Aq4EkekW2C6NqSIQ94zOMPWaDAPTPc+UxTi/2/cl9Gyr7yV/N1vp+qmdd463psiznw8C+IuaLkGWRgeEz0IW+lvbebhsakSVqRH7RjcD/673jYZQG0pnmEGdDkn5Yfs3gd95GKv5/b9KglmBtwkbY+e630vlMlfFNx8s+rs84DR+XSZ1tE2hYcPVbXznle90Pyggvei1Jl3fCTtp1cHDoiKeSV5x0ZzFU1+zwVwmi+3C7ToHv0WnzJ07hn/6Zm+Fl75Z/9kl95om3HPyboT7l3g29d49HP8b2/PX+dfywyo4TnElnz0+dS9N8JKQOP3A+EX+Eh7p3Kh8wIQTTIpTAP3V9COvRUJswBmjaVtsC2t48ARQXr647rG0peC7CLlbt6eWyZ5F0/WBdNK9zjGHgC4SzWCn7BxbVpuQRYGraJ7hYU+j7VZwaw1yIN6dwOYtXZJLjdr8ZPxzA3Ia8sTWAeq2HyKy3/qpGWldOFy+BgvWkGWb42mR81wDVO4f4AZb7Uaj0iN29LyMTQ+Li+ta3rGIPWXJQD/827791zougB0jlB0ZWo8z7mHr0vT9JwRyXPxN8LqohZ3alVYCJXV7FzYcOnAZUHed8+53IzXgiLnzv3coS+Z3PCs7PLkjtSsMtDPFFZPfDpkZLmyei7cvABmcHLqeQQclER+oZ79AT6SI+dda2zvagcJ+Japupq/5RqXNUDvjfrcx9YcESchV3keqS3QLq/RvgRxENnnEX0bfUNYobWC2x4QV/qgIX+x9cSuP4d4jcfjG6O8LpeWuHXsjoxLOBwffL0g07djXxw4wXh6a/h0bVxhbjyOgihypZWE0ENrz3rnJ5xJpMf6u9Jjo+mJh5QScwPdXfN8EhVBVSLjPLSniwF0TAxsOxbwXyBNdCZyjnGAWj7xLDJPvfttT/vMTaoxNX8aJ1mOx6S+NIfCMWDZq/4hezRsrOtzyPefRm6r8y0/5o0H7+saC/7tC/hjWnaPa1YllN5jyfEOS2AmeQfUJBZ41HhEM6N9vVIY9KDKQIjzFUhYWs01z7ScM4Ghe4ITysvDsIgDuMo9KVFpLX0BQMGvIV5QpNHB6NK2hku7HZzIP1KTOYqJybvyDyhHU/qPvgcyi5YxlaQdK3NdeA9uaZnxvGcvdrdID2WzsbwCUBMYjK4eTE83YxkId0tg78XKug525/BK3O9l/eT+mMfMoRDzoOX8cKo2mmQrA/5v3XpLgGvU/ekXL5N8Saw9hanpVzVDFM/vz1OqkLgTtfCEjpq6nhM9WWGM4F0AnJ1U9lZE1MnkRMaZ7hjOxxErpHh2SmAIOyOeCiDEi711e9125rZKdwTD6l+LXXKGH803IyiZep56693lA4fe3bh1LLVj6ExeSLygPemKBnoLA3g6xQHBBTKeHUZ3jL3czaMULHOal7X3PsflbnNBjkWEvCvZ2K2300jGPTivyKdZ21//t//TDeHTwuACRjtDc6ytte3E2lLZO7uFtHxWfXvz3nYLMzkqkpnY5HUoZGz47tFjw4/G7uqTGa8tfj9dczxdbm4YhE+DMtze7/HsdVjhgLBrUFK9eTCjhRJY6O3vV3bYJbv0XGkIx94j19uTklls60/jmAclQt3/Eyqovj4az+wZzP62O43FuZqrIhZC18S6HmCUVfdPZQGKXdxDenqPBOS/LQ4cVB+Y3Jpp789GZ/ccLAYlYZOoKvcOlR+yl0k/Fhx0ODk2JfCwNEvLOBoccOR8VxwJSuUFBaaHxQJ6QCqdHpgaEhselAYs63nnE8/rvGD4GKX64IATDPRO6u9qibIRMqGdSXPPkfl0TVRR0uY/qZ2M29cvgVzJJ4ViKUVoafOuptWhv7jdOOy2UMhD29hy/l6poNAjSDFSV3UH+/xP95fqf/iAmDG09LK7vLTZxW0WwkrOB+R+/RuDmcfITT3EMPFgrWTWLMb+zqfFoq3/8W9sOHBws4O1p/vcbnzz7M5m/QOHbcRfa1KCVwC/8++au/zwLxyFfmH/bn/TQXdPOHPzgt7CYn+V6Z2X3b5rUq6uPdUqPnpCIz4U//uOV5YG0YszfwKxtue2tdm3tOO6wi1HgNcPKICYZj6XAgnCKpHnOnzCIByQ0E8Sq5RDIcbNrExAccDIfvHYTOsWSqIUylilkhS6mCdsKRJZ3qEKqjEp2SBNUuXcbrq5hdrHHwpMM0S9lSUGnIgWv6zaMdAw0KQXYUKAZDRHS7CGfq/MOhXIhTQeHN9nkBGEvdcVGF6ZiI6+Nsb9g4rxAROqx6wAmcw+MfbXbXEmY39GdhlpGR+CGbaeXU3HjogzzFyq2tVI4LpQToTfDrRjuQARoLi8H64nGe6yEo3Ka1o51zoaYPjxJdwFMPqKPGJ2KTUYY5eIGYb84If4ad7Q+PoPpk3nBl8r1POA2WUAp7UAMAjwW/CLQqPee9TbBfcWLNkgx6/Xixp+Da4iR6KPflrA7IyTPguzPtaIzoS63yrVh0L6zBztrJ+G38J0XIH27idwATMDX4UfYbBZ4prjyXwmKEiAG8cdAg6Q0Ju9ApDjeELhGmDqvFuYngwp4gml3J9AZ4CLqo5lC9/B9HdFTGMfmoHdrVecB35angyYYTaKudPgaw1U4v6zB8b5ZnVdLbDz+k/ChSiwhJ4/zzHQdN3aPNPe6XCtAeYlQ8as2k0psK62wYzmk4VqTUtgQtLKCfCQRZCizhWftAAJ4U9n8VBsNWqKX6WU1ezWPJk9GhdilTrz1ju1ViJfyztV1l+ZxMaEP01UeYkP+YYo+8WNJJJcwiaN0i635AnjHeM7gqfUqFvmfgWJQ+Y4ck7aDvuLmUGX0Dy3VKnldvqeSJanweNGvOhkdDlarobIkXxOvDfui59Wj1RP1dgK3AU3En5OT2gp5OZ4ubHan7WbddL8FqJ0UW9+vZ4qLClOEheInzToSKwkWZKu4ruG8UbNFIuU/JQvqNH60kswhNRZzGfMT6wStg27IYFKL5LIkbgrSZaMlKyXvCf5UvKj5ILkNq4Ix8Xtwz3D/cRtSplJ1UodkDojNSsdJj0gA1MsySxPv9h4uFKDV8Xr4E/g/yNQCOGETEI5oZ5wkHCacIXQS3hK+ECYJCwTgXqGOpeoT/QnZhIPE28QB4nfZDVl7WR9ZPOUH8OgFtIAMUyAQAEopj1be1ZeKasZEbmzi6xQ2D5aenqgQFk80FLkP/HwOxEWSYLOrN+bsf37stXDDjHG/Ocvhupd9rmQAc0XXJaODgckSDKUYWWxfEXX+qjXa2Vr75u2orIUHpnYXgJEgMyVmfdQoCIS0UPqHooEJYujGUIY8Ihe1Cj1Mf0cApHNLjJIXjXwQv21dItGKlUK2uiaY8Mv+x+WqjQTsWdN210DjHXR5jUOKzMdq5Ygwn5F0gt+X2qeqCzX4A6fq9erJ4PuQK1016Ziu9zpWGnkPe4xErCRfcZz+hs8GNAyfho3E2nb/ex+NvTgRiA4hltUo0d+mis6g8XKTMeMUZJkkagkl5RGpcK0TiEwpbhgFfg0ZFmqzHjDDdw02M3uqkMYh9eFxcoCQpFhLDjpmqgmYtENnAGZaFS/Ozfq1yyMP1Jhq3wMH+MfGR97cTDOgfOqApGEzdmc+IfBXUFy0WEnaD20iy8F76/DZenr2S8HVE4qI3CmC89yyov1kMJ5ju6+DkeyAFY7+ynMXpbphBfuSc8yY3bUVzHZFC0BoaVwDVBTSrCRg2mFht/AJM/9+UnmEY6fMim0B7B7HYhwqUsxo/TJwWCoResUMIQwJ47E6CKiwUdMbdd6HK38svtWqKGQzi2tJs+9QeKi2oUap7Q7qnB6oKR9zkUQiYr4UakJxqp4e/tjFJUgHPxyezYPQbrIy5593fBpYivUKzyq4KhCm4Y9L474eZuR8aLiUvgqncUMCT5cqF4CxHoB/O23J5DBqEr4UDGmClo6l6z6LsX2ZKsb8grEBo7BVmjBQi/H+MaSTles2mKKvMLPgwmlpmx6jUZvtwRe9WEUGS9wnPaXjZT7nuFDS/+8tBZHgnlNMnYpFSelNzNTpjuRrc6T0AsrER05x0ZpwrkLXOy3IYM2SjLpvEUWktE4jfJ0PEUhY3xv5KlY9bAOxu7YPjQ2ct9yrZp8ozvs97rKy7AAZ5UmRIlUkyCvvFDJbmrC0A1vFmp/7VAgeKzQRKaUbbLQ0Ccw6SMKW1M3qkoQjFBAy4hwSqTs7SCdQ2jIi01rHH0Br05VTdvE3DHpJ7XUFifmpgUjsWh6jcjg8U0owriw0LY8sbbPAylirZWjuntQMvhOG4nxidEvkTiDSkrWWWRxUcbJAOMTl8g5apkmkek335E+IsyDPOl9GO0paNCWlHgXueeOQ2Hie3rAN/CdHxCJyKlM6ZM5LHs9NsaCJM+oP/UXsu1sebDt3prqcHUnC7NZgjVKEYEnavgH7krOsgsR7kgGIW4TaqKCHfl64ArCIrxwwOdWKDyNtHzOYKvu6n983s0ZSkLZ3GSWv6FM6UbCAYp8e/wYVij1TL6iJmihCuDJihIyM02puc9EDgkhYrxnhIUCIAuTsHO6LnXCmtOBWlKs6G2yBUi74U6HL6KMvolXkJpSqLUEpuVTWiwxpNGbapSc77isKk7bBuNKCRB5NmZz/O88TI6hkta2ovNvWLAVnVF0Nfg1hDJ7J2rHLQ/lplAKm2cHmwzq1znceGwRx/6p09sTyI5hyyuADHE1Fy2yOgx4kFpBaqzweG1LQpii1J7AQzVIOidnady5ACZwSBk1SJ6tKPypiJx6Ebg8V6MtRMwTZ2+HamXmYJR1epROyJtUpEGDCW8odto6h7ZrUUK5mhRUUKiv7pC4hTjHdt03Glu4GaxWZua2X/qQ04bsXCw10f6UcS3ga8hGnaD/+6sEvc6BnOLIviKhOJSRyiZTsIBAfM4uuZVXuFYLNa55kAcPtexS+Xh7IsI/g8hQA426EwqdHTSbZdelCLQtnnCNXoMtpZYkDYdCuci5pfbeCdO18krC3xT8ZwZjnT9SgG47fclodzMLZix7yKQp1HsOVHm/OuHg59eX5e3x0cVL7r2n+u+CiHLku+LgMHPAAS3yKMPsQ3ZgonxEUvZ5Ica6uZixX2tpwSPvt5bfZdc72yypKrcgumGhCSPVB4iV/31Xbdzs4MPqsBhVIUA0T47U6NwJMSJZ7R2xF+d6rijY8JDklyEd5It/ysgR/tbRxf8SWAoBJOahxub+jRYoIag/bw9UhZv44r5HqzhqNWrJSe7+DoVI+jzoDTazTC0oJZGHi7dQ09baK7Very5P4u/ZIZr3U5OLxvva6q29uscSO3ZtkQnrQpBcwoyeEgo8xW5jbvKGoP78fIgOxqNrmzyHJ6MJFyRoyONSVmVQScTnCp1ctjHgaG93Dm5sbsmtjXZNzdliwnwi6uIcqzpT7DS0iNETFrNAIZqSTOud9wQqrmxV89a77NIs8CgJyRovwNy1XOnbOArJpxuIzGnhBjZyosLp+KRd9xVOJ4MMZijNSoJJhUpWl6kpl1GpEkxbQhl2G6v+f0tMVs/ZNn31EjlMuKXn9z0uyJ4H+yYU+W3PlLSfLYFHzHqVemKiDUrOaqHyIlOhZW01BHQ5FNoikpLndVaXzZ9aWciMrUDH5zpKkX+QO+NfTyV1q8szoENCL7kkIPTs7+3qaAs6CyC/XQ8zmXlPmpVmPKWdgZqww1B0cKLJctEBGRo/2mWNjh5gIUMJibzO2+Eqp9G9cbXzTnPoWwZ0Kx0KnSgB65YdxNM6CoEIa8Npsk6eLiqhEBf95bbML0dLk/R52QCHP6EKjt9aAIdPzCJmZ5uRm+0vSVRajdacxVuCZ31QCjifRgBJZJjwPyKlUSwFmSuumJ/q1uibaiLngh2ZWI9MxGs0LfqkU95YehP8ugaBSNN4Pomg/MddR5txNoXEqQmzyOfbGpGng382cFMjH1FdkfvrMnKtXANy9rT9m5GrH2jy16uMsOAIN/cOV4osQH3vvWP6en1zrglQNYI575yEqmheeU0ultCE5QEnPa5MhauHWKjghcyAisr3JEat0jD3JL8TQxCi5EWmM1mCyAqZ8+ubrS20OHKkWngl8DKLijN2ZYh1VOaup6MJOKnUaiQ6alFfeGas3rZxKEpItcWk26ins9KfKrO5G+/Vx5icbtRvz50NwPxVI8aHvIo3Y/SZV/nOjmbdEGPHPEzBPn1T9bj0/VmfDhh10sr8gSq+a4ybHbWnBO5pWgPYrTNDh25KvD4paP9pjrZaDZXEHJNO7sl2/iWr41e4oz9GUcnWKCMwgZcx8lbDeq2T9Vuqq2v7JSX7hcpV+0sDXFBebiZKeTAoilajfiveoi3BhLu2a1i+PGRQvJPiSyqliAxM2HFSp+aHcrsqDVodYLFkkKIMNXlLKQOHt5RAKuXuReR4dMXibFoqv4YLA/+HFDBQwhsYdO/v7R2cmOzvCHl6ryCWG8MmtuWLW1zQPDLnaL22OKfu7kH5rwO1DnWZIjQMRRdsTzXSzPaonITID1ortgiAfej3rgr9N9enq0jR/HK6yNi7uZYzan5yy8bplrt/SnHl65klHxnuLYn7nJoK7RBn8FAf4A+NkynDeTZwG36AIjSLTpe6qtRqb01CqWmFhUbwRinelbcTHEGkTDoZaKt3aiWY8wV66Hu9xy6RwA9j83TIKoefHKwEW05KTHmLXb5mTi/5NdbfshbejCKACyIn95FLwsTnlWowxzMK7JTs5RDDDx+HIaWWIEXdnBKiYE6RKc7ReIF5lKkXimMyWg77dF3BzJHfCSgGJV8XHLJDb538t3zcMlzBW38c18+iKLQco8iEIIFOav0/CERq5NHSReXAF+7g36n2iVUKo0ynPU4acibAH4WhgXIulhaaejCt5LkFvr9N41FcLzQYThcJRij8ZszBM3Ejo1Cr9NQDVwwwoBQxnIHp+UYFor+wAMUFtnFKhSyzd6p3fA8VDDIo3kppzc6hx42TnKh4fokFezxQsRcPBjgsGjmZz8wS001HR3hY0HBgiTLOSNQGfwGvwzSKMtnQlWKdKTNS9WKokaOFSy8C365LA5z3OPAlbDqKQQlTlGqdiYhEPneJH87Wymef1NUcJDXGjVqmhmtzYpfcfbcMpvvQ066uy0yvFd0ukG9rhbBS6/9tTtG1qamtPFXzr0jdRqqyolCqbWSmcVzElkO5o5YKZXoXluM4B81ki5hNJor2uG71G9y+7A9jT1IzoOF19q8V4Ny3MKk/KgpNJN3nBkMuZUakMJH4UyswWLeF0jqbGCvVuN9aWV93pxWnqsqbHmkvT8EL3Rhs0K2xsKPUqIgSqhR2/gkneP63ZOcS+TwrMF74zr3WcxHcufaK0lLrE++OpzYfPhHpYplQGJREni3ZEh599lh2NdBZRCHWb1DCwq4CNLqvK75jh4UiHQtLEtPb1aonGZC+E7jw4MGRfJ5eoaXt3envZmDIUGglkdCrVOjlzYLDR3uDW3J9n924+7kLSOEU3uNsRslh6ELDEoH/JY2d4zT4yqLS5QxHh1Q6TbVIwVevv94YGk3DJXxWochll0tUOt31ynj3LV0Oh+JSBsV7h5Vqk8+VGmYLuVWJkUUwCe9xMXXmFmZTidRxgAO0o7L+jduAkqcwey1kI0NChsl2citrFKC0uW73bgdUFCiP2qxUBfFNmx1jjrwMKVYqgc/VyOr6ywGo3aA5sOkzGz4NzpOQ3pC444RhJP0a26gTZsTZJ2Ta3PCYTHeneu+XrvVTZw2xXiNCbTqs9OTSjWdAax2xcmVS56oZYzgy2x1YCNQc3cSWQ9LK0JZliVYf9Ab6Dnos9kpr8tc3CGVVk5tCDklTBDgiw1PydNkXjwdYO5HqGflrY/yO7w5eS1hplbyNw6qmKaXO9vQ2sF0L4cRu32CDYFvtPYpYGTk5IkGhN9Krfn3mrKtRs5tn4OzzMtiLsLQ4q2R87VklVb0aMYo8NFZ4FpS2fWhvqZmZNGwkNstkqZDfRMVOjswQVP7WMNsJ+RneTA2ddCPLcIYSVhJHSx1ybYFPsY3WPomfTrzRQkyOZNuDQ5QAMswTtRDnz8NlOV072Nw0sF0WD5FNkvZmgRCbIa2q0sfpcEll2IjCFRW/jp1aWBJLOmH6ty+6nRxGLjLokgHGS8YF8oQEpkCzahxTFmaqWNZWwkJFjlzLUpEUdH4NZehGolQDZ2LtiahZS9PK3655IE9pZFCMwk0Vh+bkShSLZaZ2h3AqOUW1PJ3fWp+heMd7+ndOufWEN0IP5nZyPbkYpRpnj/vHRTYkpL/fEalqD6KwWq+h2goCl1HbvnRDISUufEZxmFvitKh17e/O7pyeVoEaqQ9Vf2mBeM2S0KKyQySI1TZu7GkWqwmRbl0hZSbODTzEXLghoNj4JzffHcnvNDHJnOOEvDPoGTfyr8y/vvELKY2qW5tAqmQcdx5jOf42lMhPtFhPKvTItbhstKcV5d152XdQKCWzsNOVF9naIkiGGKaLcjQuuEnP+M8mAeBXOsk1BZtAualZEsHmFjnRIVYMGayL7lld7XWARKY8vxJhrqWgR+JZdOmPVzAsZs3lkjw0jaK8zWUKZqUraenVoEl6O7MAW/vMkkN5UK3r0OhyKlj6P02KeArMLEvRF3gEz8C8DVaFfhmYe1IxazE5aHs+elEvh9Yn0dLFfB39fOXo5L83cIubRDv/7ya5TMIJMxQSF5nPmVM2sVhnr2YJEgT5khh5x/bwrrYFUjctRRQAwZ0UnzfLQVixEwPyLBKSZdEGjtMFPWLM0DWlNEwvabWhH83jsuTwvzfYrzjhsApsG61IYpU50Um98DTYJwONtXE7BaeYWMsVWVSiOkonHI7Af6cLflzD/z9yP5epvURCoWsyixyKHanMFljDxRjzc6zbJh6yq7hp5ndVNTvPFG7UUVS85oI+FTwSiG25ysJ6bTmDFYPc0UDT17uSubFFWrOkY/Icgxy9KDQRJN17gL0K1gENmrj/xSHja9NYpwLFXKLIClp4cVshMbu5Pzolt4kCZdXYoQHCrpTIbkvcTeLc4GULam9QQyrHM14tkgY41oEOo6IPa3SQklXR6j1qHFR5EDLww2mDFZw5Y3sU5eUfzVhVtpXTlUFXV5+3zNDxwK9XQT+CqMIvmuQ9gqKr2RojObnd7spYZHRDx+qZw8aPlrLGJ+eeBM2I8QdODBY2P94lNYe+zTsWZEUNf9HWEjvOt9ZpoTl1CpCJ4hrU//10MpdtE9R1gYqYWjIbtwEp4UCRqo/DGFbMyFenLctfpLojld5MTNNiPd+1SmIPoFeFVjJTiR8K7Uec2QQXBCI9L+gUe8ZqW9yjYaK7llkssdrbo4hRrHb2sNPTTzfw+5VBOun+iVjOitWVvuXlDw9uXzq/eb5g2JcEDZrFNflSqbpHHHF5K7kEMdguapOHtewwq3VtJIlDUYC6zMj+0pzn/z6uHlO5yWqZLHnugWsIEzCVGedeuAZmBYeoBZRRkSfuW3XDzzQpNxEpv52CE/zZ8iD5irNTfholx+U31G00d2BN6MyofppGFH2TJX9j58Gu9LRB8Zp60AF/aA/JV5087H/LtM09GxtiqqnEJx9Jvjl520WE4frtkh9HHzsD8dqYxtr/5X9gJeJQJswWXUwxNfk8dY51CObWJpLXkQk+3JWtzlwuC13A4cbv0j5ZfCpZaBynMoT4MqW/aTRdx2UleNc/+jms31OPI8qEvLt+MoQ4k38XQBhh9lzl/dVxCt/WBJo0LZRhgXYhRjVwuW4OpsQVUakIXgPfSnn6TqH2MhVKHPvDusuxWGoyKpEqWuWJU2sZDQZDLGhKcICJZRrBs3VkEqQuMR5WO/W4vw3LV+WSxPPK1q5f7yySUZzs+2wgkSjv6PwmS6SUVdAdMGRRhkD14QaFdLHx7qJEc4nGrNl2GIcKH66ofngXu1RuO0BE1db1b9lC59CHozblaUkOCO1iIZUsrDSXFrIvvjTHefuQByQ9IoLv4LyGzOAbtbQHXnj+MOsNCvzadF+6UvXNMK8kQ1XGtH6/rUFPF/t0BP0/X5XzKUlW0azUnFKpqUZVxFcBYV3rGm1VBXGOiMTNKmJz7aG3m5Dgpgp5bqSF8H+3B8vW9F6fNIqqQUxIvvhZVGawU6k8N3tX83Q0PKZB0n7O1mA0SnFEvOR3e6WkKOpYHOgaT57BaNxAz8ySsdE14/TgQ+/LuYDesfLoSBXt1AcEtDBOFReC1fcuE6YjzjMVTTRZXGaZlOhnsog/39KZ/gy2ncLCYRpLoPOMcdKg12WyHfkVPDGQBAo0YHkXlJcxODykUGtrUCVfv/6+HcYde2FM4ZbGu28fjkZN1zJOZp4ln25N8na0tAfczV8xwvjko4U9aAllL6KKmqRIP5XNJlEoZ4DprO0hB9zqFf4v3tiRVSQZWNgam1hZPWmxNlHShjxut1mVZYu0iEvpAlHEqI2q2PLKb+fQ5TE4rDMQNuZF1mWveV3h9FqRQhdU9hgaCqqmRywmjEBQKmVzNOL6av/RAbxvhqztWvj3R/nMTML/biPZUUn1BLFQRVbOEVYsSMbSG8KW44nN9Xj8CC+uMH1V+AVfTtJcE00WB1ywow2RccKjSk2DVirUP2gdY3WYDhFUy4+K8/7MZjtHLMq+7rSNETslEjBkGdrFF/7WHMHNYOPwD4hSiLkJXPXgSUJZsNCA1gZuHrcbi5p76X6d/+7RZhpdhO3YO01/zGL5xl0OKTOFqNVAQedmSzW0aEc9rg5Swk4+uBpMexNbvz2aCKGsGCPW3fZWcIjdrbazdnLsPvUrZlEy7ey54tMtZIblwNaZ+YdNQc6q/osoJVM1f+XRXFGiGvmpGfNqOQMIIhZxK71xxn51Zf0IpDZ4ugqLDG5kkmWb6BpVIr71m3NX8RbzTNOw/n0tkcVjFIQ5CblHGVWRUlQ3sqHY3a65t7BwmVKTUr7N8FVlpRacKhQ5++z8SI/4EcWvO1so0naFqVs3PeRgqPj1Ui5s1Ys2haGQb3nIXLyFaIF2s4B/V4UUFSUZik/hyjpIKddvZBPBS7rWdI2s5dpSLWmrGumbpyiYGYObqZn723xKSDPCZ8d2UnBuA77inS/pFsYxt4bs1hjGJOPrHNZtZHBF5UGf733cpgFuPgeG6ubzRuqM3e/ETgYYQMV0tmUA18IOqtaQuTXWMujOkuxSEubfPPnB9z7e9yzshqUrsLlL/XkertS0KCommu1LQ742Y35gWvHhgraiksVywj+dCl4Qd4XLZXZyqmJQp1t2qEoJ3T496mrw1ZiQjy46/yuVMsNgxjibpW61vBjEtdI4sU1xnf7vBrONjQV9h69u+Rb0FVMl3hT56NoMaLQ6oMMQfdDZEV1X1AUFDsWYgtg+J8T5bV4QH2m0Tc4ci8f3OpGjjEKEWey1ZErK/21XcPOAfT4aCrXFmF6yb6WJUpV4RKqkGDLvVEABGimle5Y2sryQjOUUbrwEfUphxMbVxNSpvqGZX9r6wVfrZixN4ZjK1SzriuV8XFwsFAJsEurQ9ed1ub2xFik4Q4uNa5vrBGgoGg3khRyFM4o4szsyKE6rmxa8i9Mo8hiQobdb6zOU4vFuZBuZmH3lAbZoBkuLlWECo9Mf0djsdvsO42NqZVm3BqJo8XUtMkvncDKCkvWv/8tyNX4zZNaq5FK2eIqIVAnrnKnJZdrd8L1mBFKjZExSgYDBLDt6W7f4K5kcgw5thmCXzjn/Bmo3mCyO+7n6/cBkamqjTn7o3YXp7+305kr4+uuqsrCydE1IIazpJBnj9F2mEAQVGxOmenUXnlM9O4682FDBW5JlHOeCvFz1iuPx+I6kLFtVg4dOTyj7EKWEdhwaD/soU7dnKtzz9ryTJ5lkm7tgik9oDCBEYkmSCNuEk3wNEbba+IsIVh2KxDsXt11INEedjSqT3mhLJUQXHEQjOOPcqzpqcHVQMLzzV8BXHq9l+QsY16fBFZ0MqLOqFErlcGobIDdBOSAX4uiB7pIsW8sgmIXLW+h0LfrO2ALJRZPMsbruphfGlG9kQi2ih6Zo06SyYblB36hWkEiaiMVw8jFh47+tOVOsjp8kMDJNZPDOh65XSo018akxqGeEx3X/mwrlYbnoHrhkQYugH4vz/eqQktZsljAp9vBDmlESxGMUy2OQhQlnLQxh16T73jJdXj7iurJOJcpOTFLxs8wOHhV2KCKdWmPswKQ6l2sUVqdX8wlG2gEXdDiPtDTjZaXnDFOGomg0VIEijWNbDDB6SQgneBg+0IL9YjlvgTc8r8EOE+euf0Y6YdBwNkPSCNP3+hZ99LA48F6qjmNjLya9qjIGn2mSYNulUAJ41N8UzkLpLalKG940PMSOJPHE7n/l5BrbpAEosIqa9bLTdjSjzwQk7PP0Q3ZgFAtKfcRtczVc2oC/oYdnYQ0vZvz7XfoG1+qS9xrNEepW/eU7wLmrqrYa+LQdaoWYkjM6kDjUbDqkLzlsdR/kc0q2dlrqfPa60BaEPFd4bH+gnWlDsg/1Yh8+JJf+6BvEV2QOGIWIOvz/Jd8v32mS5vIf7+o94UdgkGwx/W9VNTgYUidJGWVZq7KsrviPUnxfSUvV86FjfF7rM30RDXrfImoaSGwEdOsGBKJXt/XiunrZE42UbazaeCKu7G9ynGkRCSKI3XkD1dI0Wan2YSM3Tpv/Raq0sZFCt2X3N+jvCO5iqYnSbwhe2M+AKY1IhdZqbW94iYaw98Rax4oyzSRqAnMjrFGJeGKvCzQSM7Sjq+GLj+oyL2mtOluhlJu6E5zJl/niiYlBadUVnjJCJndAq9PR2C8UOlIwUSk3xSF64qC8rQ5fI5kSG3cY71C6bRCaPXF860Otawpf/mjBdeFKYyf++r15YZGdmV9dzE5EQ7bAnGD5A1dMr6123s+igUP4itVgWHhfm1PubtC5fywsCggzuLLlqxbLv+47N3SfJhCwjywU4r/kobKCoKyCGqVmZONi8v69IauvlZ6SFAeBmmaVTPNKuY4FQ6hpI845Z8kpSAuMN6JDTWq9TMVYNAecBsXNbYzz+Q/yOkP+W7ZBjx9ARAsHtkv4PrBYbcKc8zc8bu8vO78+wXs7mFXb82sUVni42YLX4r0HEgjpRbZXiZwz8HlfE1T41zHstYcgsbgYiSsV5ikVUvo8ScS1yd9T+lxnUDPoQkUi/jR3flDavFvIRKNghR8vi+cW8eS6Fm9ZvrxK1FfFItPL48OsItkV2/+GIm6NKnzS1HvPCpUnkyk0Jbq7F4LTZgUEMo903ZFIWQejVXrN5BnlQOQtkWt3Wl++kJCEqqJYVwYaCnx+JhHP/T3g9FMFUhUbM9puVrsNPXQfZQulKxFbLG2m7wZgg41Oux3QkB89F5krdd2bv3qybOHk5B4WOS15YEwAvlYVSNf5tO0KcVGtYcUpvUbqa03JzjS5+e5HLGEmvLfMOPF0uCvOnbrsdOMILCpVlGihuieC+VBgKwX7yxk+LvkPtyNQKKhIadrNUapN7rxrup6TuU3qy6gwon9DQUAg0guQVQ0dTWgLHnpkFrXoIHno45nBl/qWXmS31/a8DIbqRD89xH08X7l7bZc3cmTZ/InqXCIatLUDjCmN5fPl4mJh+5AeXGX3fmA9ICYd9/U1IdpZMzsyPlVIbrwh2ri1PBJZrNpqfO08s7HTsf1uOPyITf96Pb2gnqmpkYGuVqa6B0OTcxFqaWFqxFU938IptDYo40hMCdYojVEVVxOTJqoFZ+Lhf5a2qpXKr+PRUjhRh3OkGrW1zKr2VhvsM2R4HUlrWg1SKaNKWFvlfnlPXvhDzO5nEdKQE7MwKH4Z+TsGth4oFKHJqgzoKcno1+2k3+3xZtbymaDtj+f7E2rN1MTYSEVDx8rzzj6e0R2sKLWaTUasw6DSRG7TCvhQ5EcfcJYQluGH4t4ut85VxrG5/EYlJV8n5LRxXetcpx2F8yVumjQkrR3lKhe2zgp1ccbESCg04HN5gp56xyRLhhkuoKbAtEOGkyTAdwa3whb+kI2ZYuS2owolanLI/+LLSyuUJsKD+BB+g1XmwftcUAlUNttb2l4rN6kgLdbXeTfrJLjK0/6sQutPw0eXe2MSUkL7QTNQ7p+7R9fkNRgZ/q/GRMCyfPyqMgk4pdSfq1QtrD0dQtZXEAzBs4JSoDqIzeR0shJWyp7CzEyeJG9DHsYd3h2v4e50mlQ9ltXS+bGskhodr2daIP8AKUij3XTAQUVQYVDOT/pDQLxBssAtiAnAclU0Sz8Oy/IYKfsET2ROl9G83ZLvkFIiO8p7ICVkXMZklc9a4FDcuVWuEe8gBqRtHZV8BOgm37usUi9AxGJ/5onTlV6xLfP4NCJ0/yS89MXbrzfGW+Q3KyktKZBZzMTmWP4z0vALFVgXcITQD2Zdg0jHpem2W3nGjrctdecJA7Eizm1Xi7bsZ6D1fc8utLP7vixUiU4jKgdUdvMnwEjuWzx/6pYWfPiDNZP/5OOY6qa1B4vD1J0a0Wu5Lev0DE9Eo07UUYeVtGbbmCOKYNNklZWVZbFY6C8H908DbgbSV1DJP3IdFCqN1J3NItLySoybHMlOZ4sGhhhx7T+wBFO4kAFqGahpNYutMgogCVSOsX+p8phMAWo3WIHnGriEePcP+7FWYx/5JA/3A2uHM6EkgNmpjSyMTKCAsxHy1z3oNCIzMDTUrzI0MYy3NHJ8qBk+rtUJBkxxlTWCEyFGZJMsRu1DQo+u4tuFWtpryZF8vePvH5k6Vqdm6uI2/Ey61IyflzE91gtVMp+q8lt42KytMAB5rHt28OxzfxRIFEm+TlXzyhLXAUAQhL8e60pNMvQYb2gBoNP/OpzSfAvmGhUVz2qx7r6zZyuwS9IXKMOXABAADsev5E8Xo1Ntf6vhJADgl2OPL+YLr/yGe9dawUlrXA9ggQISA9+eVcsx0W1euA8z/fO/xlOIO30N8GeQsC2zRZcxCunutc2AXn65j9EYLPkseHy2amyNrkkjEVkRZVVefrVOFQVwRTqI84V4yGchwbHw7qZsL1+Nqb20D06avLpMBq6Knhb8FbkWV8UL8bmyaeDKrJBRxgD25yFs7PZq0HTH3KlPEzXxSXyFh9wS/O1jojG/XfVP7M4ikKM20v1Df+4jcDEOcfGlavxkDeoKWIx5k7Hkh5kDa0bhp0RROhqwt+2uqI9Pcu45AF85Lpxlbhd0P2B9VA7MrsKHtUk61hxhXqRtZTe0rj7byzzPXuUnlMvaSTPaL29AK6l6jZnzTgIXJ2JDrHfcXj6L+D2X3aBmtJDq6TU6sD0cuPuEKxs09JLvfLmynQ1kAyHV71lTWtx2ahHZELaJyvdKDsqm+r4mkGHAicBemc6S25HYeQTGxreucOQl004EuMbTRBg0wrOhvlBXpOAgLSHAxVHHDiHKEQ5FmnWHwxSfQ9PE4HBV+9Ph0XhfSnvGVVsRAonzwDEicJpjQuagY0YkMWLJXSXWdbHLsZFmyKlCoMupJgPj1CBS7dSikivrIBQOk4QIHJ8JbCkqYsISv5ida9G8KWY2yxG3nxBJbDtft1+zKcyZ554wZYHbupgV2t4patF0uH23sIh5ClphWsY7soXfZ9acmEaSlj1m+3lL+oWBti73L1tVz1jniloWtmRGFCpWOpFylaWhs27FLD8vw75dqcvGs+LFu8J9TLxqXqM/n42Bqa4xazDLMrbE1eh2rRpTchIJzQvIH9Rwpd2tVR9rQwmDRFLKrupWblipPs5n0Y6r5Zsjw3agFNnxaEftCngqIXaIW8bRGl85n94+H3afEzfJYKoL2JggIyqNHGa4qxTF32TrdnL/zV8DEFqTngoUxeFARx+acAkP5eGjIgIiRGVEMEVMJCSFSGFJKqyqk0aNBo3YpONJBr5kikzkBKMQJW+IRSVq0UgWXcmmOzn0JZfh5DGSfCmQQikSrRSLTkpEL6VSJuVSIZViEKOYxCwWsYpNqqRaaqRW6qReGqRRmsQuzcJwcHJhuXl4+fgFBLVo1aZdh05duvXo1affgMEUGTJsxGichIwZN2HSlGlhM2bNmbfLgkURS6KW7bZiVUxcwpp1Gzb9uD38+NK8yYYQCjI0B6CQEyNMORiRw1YBYkSKNTTL4CYfBIN6TqAopK6FHYSFlBFZ3ki0lEIYGrxBl+qYv3gGNhNQCQrb2t/gxNTGyomqS2PcJjEKERZeSUY1KUCkOKKMzkGGEjFqwbg5kK3pnZ2IRCauAoUgyOAoOSHKQLgIcUSJFmPcnJCQ8DoJJcJFqETR4hiV0ww5NSBWXVeX7+/Q6cRmRLtt0zEdC8Lw5fFY+E/Uf7jw/wPgHSn+h1A4n8WM9swZVqfoyAHEgmtUcIhhJ6uLAhSiIlSLhkbVcQZHfJnUgGopmrtWiFB4x/6xv8SnMrVxedn8VOZ7SmO/I0BbuhyOWvOLi5l+OwCW/ih+76ftb5iLRhckF71o4FnwWw0UJoci8TvzGOJTd/HmiksAAA==) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}@font-face{font-family:'SpotFix Inter';font-style:normal;font-weight:400 700;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}.doboard_task_widget-send_message_paperclip .doboard_task_widget-paperclip-tooltip::after{content:"";position:absolute;left:8%;top:100%;transform:translateX(-50%);pointer-events:none;background:0 0}.doboard_task_widget-send_message_paperclip .doboard_task_widget-paperclip-tooltip::after{border-left:8px solid transparent;border-right:8px solid transparent;border-top:8px solid #545b61;display:block}.doboard_task_widget-send_message_paperclip{position:relative}.doboard_task_widget-send_message_paperclip .doboard_task_widget-paperclip-tooltip{display:none;position:absolute;left:0;bottom:0;transform:translateX(-3%) translateY(-43px);background:#545b61;color:#fff;border:none;border-radius:3px;padding:10px 16px;font-size:13px;line-height:1.4;z-index:100;min-width:220px;max-width:320px;text-align:left;pointer-events:none;text-transform:none}.doboard_task_widget-send_message_paperclip:hover .doboard_task_widget-paperclip-tooltip{display:block}.doboard_task_widget *{font-family:'SpotFix Inter',Inter,sans-serif;font-weight:400;font-size:14px;line-height:130%;color:#40484f}.doboard_task_widget-header *{color:#252a2f;margin:0}.doboard_task_widget-header-icons{display:flex;gap:12px}.doboard_task_widget-close_btn{transform:translateY(-2px)}#openUserMenuButton{transform:scale(.85)}#maximizeWidgetContainer{transform:scale(.8)}.doboard_task_widget a{text-decoration:underline;color:#2f68b7}.doboard_task_widget a:hover{text-decoration:none}.doboard_task_widget{position:fixed;bottom:20px;z-index:9999;vertical-align:middle;transition:top .1s;transform:translateZ(0);-webkit-transform:translateZ(0);will-change:transform}.doboard_task_widget_cursor-pointer{cursor:pointer}.doboard_task_widget-container-maximize .doboard_task_widget-field{display:flex;justify-content:space-between;flex-wrap:wrap;column-gap:32px}.doboard_task_widget-container-maximize .doboard_task_widget-field .doboard_task_widget-submit_button{flex-grow:1;width:none;max-width:40%;min-width:300px!important}.doboard_task_widget-input-container-textarea .tox-tinymce{position:absolute}.doboard_task_widget-container-maximize{width:80vw!important;max-width:780px!important;max-height:75vh!important;min-height:75vh!important;display:flex;flex-direction:column;-moz-flex-direction:column}.doboard_task_widget-container{width:430px;max-height:calc(100vh - 40px);display:flex;flex-direction:column;-moz-flex-direction:column;min-height:490px}.doboard_task_widget-header{display:flex;min-height:41px;padding:0 16px;background-color:#f3f6f9;border-radius:8px 8px 0 0;border:1px solid #bbc7d1;border-bottom:none;justify-content:space-between;align-items:center;color:#fff}.doboard_task_widget-user_menu-header{display:flex;padding:16px 16px;border:1px #bbc7d1 solid;border-bottom-color:#ebf0f4;border-radius:8px 8px 0 0;flex-direction:column;align-items:center;color:#252a2f;background-color:#f3f6f9}.doboard_task_widget-user_menu-header-top{display:flex;height:fit-content;align-items:center;width:100%;justify-content:space-between}.doboard_task_widget-user_menu-header-avatar{max-width:60px;max-height:60px;width:60px;height:60px;border-radius:50%;margin-bottom:4px}.doboard_task_widget-task_menu-item,.doboard_task_widget-user_menu-item{display:flex;align-items:center;border-bottom:1px #ebf0f4 solid;padding:0 16px;height:52px}.doboard_task_widget-task_menu-item-link{height:auto;min-height:60px;padding-top:8px;padding-bottom:8px;box-sizing:border-box}.doboard_task_widget-task_menu-item-link>img{flex-shrink:0}.doboard_task_widget-task_menu-item-link-body{display:flex;flex-direction:column;flex:1 1 auto;min-width:0;font-weight:400;font-size:14px;color:#252a2f}.doboard_task_widget-task_menu-item-link-body a{font-weight:400;font-size:14px;overflow-wrap:anywhere;word-break:break-all}.doboard_task_widget-menu-footer{position:sticky;bottom:0;z-index:1;margin-top:12px;padding:16px;font-size:13px;background:#fff;border-top:1px solid #ebf0f4}.doboard_task_widget-content{flex:1;overflow-y:auto;background:#fff;border-radius:0 0 8px 8px;border:1px;border-style:none solid solid solid;border-color:#bbc7d1;box-shadow:0 4px 15px 8px #cacACA40;scrollbar-width:none;max-height:60vh}.doboard_task_widget-container-maximize .doboard_task_widget-content{max-height:inherit}.doboard_task_widget-element-container{margin-bottom:16px}.doboard_task_widget-element-container span{color:#707a83;font-size:12px;font-weight:400}.doboard_task_widget-wrap{box-shadow:none;position:fixed;right:-50px;padding:0;cursor:pointer;width:69px;height:52px;border-top-left-radius:4px;border-bottom-left-radius:4px;background-color:rgba(255,255,255,.9);border:1px #ebf0f4 solid;display:flex;align-items:center;justify-content:center}.doboard_task_widget-wrap img{width:32px;height:32px;transform:scaleX(-1)}.doboard_task_widget-wrap.hidden{display:none}.wrap_review{width:164px;min-width:164px;display:flex;flex-direction:column;height:fit-content}.wrap_review img{width:28px;height:28px;transform:scaleX(-1)}#doboard_task_widget_goToListButton{width:100%;padding-left:16px}#doboard_task_widget_goToListButton img{transform:none}#doboard_task_widget_goToListButton span{margin-left:16px;color:#707a83!important;font-weight:400;font-size:12px;text-transform:none!important}.wrap_review span{height:54px;display:flex;justify-content:flex-start;align-items:center}.wrap_review:hover{background-color:#fff}@media (max-width:480px){.doboard_task_widget-wrap{right:-70px}}#review_content_button_text{color:#d5991a;margin-left:6px;font-weight:600;font-size:14px;text-transform:none!important}.wrap_review::after{display:none}#doboard_task_widget-task_count{position:absolute;top:-12px;right:4px;width:22px;height:22px;opacity:1;background:#ef8b43;border-radius:50%;color:#fff;text-align:center;line-height:22px}#doboard_task_widget-task_count.hidden{width:0;height:0;opacity:0}.doboard_task_widget-input-container{position:relative;margin-bottom:16px}.doboard_task_widget-hidden,.doboard_task_widget-input-container.hidden{display:none!important}.doboard_task_widget-input-container .doboard_task_widget-field{padding:0 8px;border-radius:4px;border:1px solid #bbc7d1;outline:0!important;appearance:none;width:100%;height:40px;background:#fff;color:#000;max-width:-webkit-fill-available;max-width:-moz-available}.doboard_task_widget-field:focus{border-color:#2f68b7}.doboard_task_widget-input-container textarea.doboard_task_widget-field{min-height:94px;padding-top:11px;padding-bottom:11px}.doboard_task_widget-field+label{color:#252a2f;background:#fff;position:absolute;top:20px;left:8px;transform:translateY(-50%);transition:all .2s ease-in-out;pointer-events:none}.doboard_task_widget-field:focus+label,.doboard_task_widget-field:not(:placeholder-shown)+label{font-size:10px;top:0;left:12px;padding:0 4px;z-index:5}.doboard_task_widget-field:focus+label{color:#2f68b7}.doboard_task_widget-logged-user-name,.doboard_task_widget-login{margin-bottom:16px;border:1px solid #bbc7d1;border-radius:4px;padding:11px 8px 8px 8px}.doboard_task_widget-logged-user-name{display:flex;align-items:center}.doboard_task_widget-login.hidden{display:none}.doboard_task_widget-login .doboard_task_widget-accordion{height:0;overflow:hidden;opacity:0;transition:all .2s ease-in-out}.doboard_task_widget-login.active .doboard_task_widget-accordion{height:auto;overflow:visible;opacity:1}.doboard_task_widget-accordion i{font-size:12px}.doboard_task_widget-login .doboard_task_widget-input-container:last-child{margin-bottom:0}.doboard_task_widget-login-icon span b{font-weight:600;font-size:12px;display:inline}.doboard_task_widget-login-icon span span{font-size:12px;display:inline}.active .doboard_task_widget-login-icon span b{display:none}.active .doboard_task_widget-login-icon span span{display:none}.active .doboard_task_widget-login-icon img{display:none}.doboard_task_widget-login .doboard_task_widget-login-icon{display:inline-flex;position:relative;width:stretch;padding-right:24px;cursor:pointer}.doboard_task_widget-login .doboard_task_widget-login-icon span::after{position:absolute;top:12px;right:4px;content:"";display:block;width:10px;height:10px;transform:rotate(45deg);border:2px solid #40484f;border-radius:1px;border-top:none;border-left:none;transition:all .2s ease-in-out}.doboard_task_widget-login.active .doboard_task_widget-login-icon span::after{transform:rotate(-135deg);top:7px}.doboard_task_widget-login-icon.doboard_task_widget-login-icon-hidden span::after{display:none}.doboard_task_widget-logged-user-name b{font-weight:600}.doboard_task_widget-logged-user-name{font-size:12px}.doboard_task_widget-submit_button{min-height:48px;width:100%;max-width:500px;border-radius:6px;font-family:'SpotFix Inter',Inter,sans-serif;font-size:16px;line-height:150%;cursor:pointer;transition:all .2s ease-in-out;background:0 0;border:1px solid #22a475;color:#22a475;font-weight:600}.doboard_task_widget-submit_button:hover{background:#22a475;color:#fff}.doboard_task_widget-submit_button:disabled{background:rgba(117,148,138,.92);color:#fff;cursor:wait}.doboard_task_widget-submit_button.doboard_task_widget-submit_button-invalid:disabled{background:#bbc7d1;cursor:not-allowed}.doboard_task_widget-login-buttons-wrapper{display:flex;gap:10px;margin-bottom:10px}.doboard_task_widget-login-buttons-wrapper .doboard_task_widget-submit_button{margin-bottom:0;width:auto;min-height:32px;font-size:14px;padding:4px 12px}.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-forgot_password-black,.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-on_phantom_login_page{flex:1;background:#fff;border:1px solid #22a475;color:#22a475}.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-forgot_password-black:hover,.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-on_phantom_login_page:hover{background:#f0fdf4;color:#1c7857}.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-login_button,.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-restore_password_button{flex:2}.doboard_task_widget-issue-title{display:inline-flex;flex-direction:column;transform:translateY(-2px);max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.doboard_task_widget-issue-title-text{display:block;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:center}.doboard_task_widget-container-maximize .doboard_task_widget-issue-title{max-width:max(200px,calc(100% - 260px))}.doboard_task_widget-issue-title>:last-child{color:#707a83;text-align:center;font-size:10px;font-weight:400}.doboard_task_widget-hidden_element{opacity:0}.doboard_task_widget-message-wrapper{border-radius:4px;padding:8px;margin-bottom:14px;display:grid;justify-items:center}.doboard_task_widget-message-wrapper.hidden{display:none}.doboard_task_widget-error_message{background:#fdd;border:1px solid #cf6868}.doboard_task_widget-notice_message{background:#dde9ff;border:1px solid #68a6cf}.doboard_task_widget-error_message-wrapper.hidden{display:none}#doboard_task_widget-error_message-header{font-weight:600}#doboard_task_widget-error_message{text-align:center}.doboard_task_widget-task_row{display:flex;max-height:67px;cursor:pointer;align-items:center;justify-content:space-between;padding:0 15px}.doboard_task_widget-task_row:last-child{margin-bottom:0}.doboard_task_widget-task-text_bold{font-weight:700}.doboard_task_widget-element_selection,.doboard_task_widget-image_selection,.doboard_task_widget-text_selection,.doboard_task_widget-text_selection.image-highlight>img{background:#fff07e}.doboard_task_widget-issues_list_empty{text-align:center;margin:20px 0}.doboard_task_widget-avatar_container{display:flex;height:44px;width:44px;border-radius:50%;background-repeat:no-repeat;background-position:center;background-size:100%}.doboard_task_widget-avatar_placeholder{min-height:44px;min-width:44px;border-radius:50%;font-size:24px;line-height:1.2083333333;padding:0;background:#1c7857;display:inline-grid;align-content:center;justify-content:center}.doboard_task_widget-avatar-initials{color:#fff;width:inherit;text-align:center}.doboard_task_widget-avatar{width:44px;height:44px;border-radius:50%;object-fit:cover}.doboard_task_widget-description_container{height:62px;width:calc(100% - 44px - 8px);border-bottom:1px solid #ebf0f4;margin-left:8px;padding-top:4px;cursor:default;display:flex;flex-direction:column;justify-content:center}.doboard_task_widget-task_row:last-child .doboard_task_widget-description_container{border-bottom:none}.doboard_task_widget-all_issues{padding-bottom:0}.doboard_task_widget-all_issues-container,.doboard_task_widget-concrete_issues-container{overflow:auto;max-height:85vh;display:none}.doboard_task_widget-all_issues-container{scrollbar-width:none;margin-top:10px;min-height:60vh}.doboard_task_widget-content.doboard_task_widget-concrete_issue{padding:0;display:flex;flex-direction:column}.doboard_task_widget-concrete_issues-container{padding:10px 16px 5px;flex-grow:1}.doboard_task_widget-all_issues-container::-webkit-scrollbar,.doboard_task_widget-all_issues::-webkit-scrollbar,.doboard_task_widget-concrete_issues-container::-webkit-scrollbar,.doboard_task_widget-content::-webkit-scrollbar{width:0}.doboard_task_widget-task_title{font-weight:700;display:flex;justify-content:space-between;align-items:center}.doboard_task_widget-task_title span{font-weight:700;display:inline-block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.doboard_task_widget-task_title-details{display:flex;max-width:calc(100% - 65px);align-items:center}.doboard_task_widget-task_title-unread_block{opacity:0;height:8px;width:8px;background:#f08c43;border-radius:50%;display:inline-block;font-size:8px;font-weight:600;position:relative}.doboard_task_widget-task_title-unread_block.unread{opacity:1}.doboard_task_widget-task_last_message{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:85%;height:36px}.doboard_task_widget-task_page_url{max-width:70%;height:30px;display:flex;align-items:flex-end}.doboard_task_widget-task_page_url a{color:#40484f;text-decoration:none;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.doboard_task_widget-bottom{display:flex;justify-content:space-between;align-items:flex-end}.doboard_task_widget-bottom-is-norelevant{padding:4px;border-radius:16px;background-color:#f3f6f9;text-align:center;color:#707a83;font-size:10px;font-weight:400}.doboard_task_widget-bottom-is-fixed{border-radius:10px;font-size:10px;font-weight:400;color:#1c7857;background:#ebfaf4 url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkiIGhlaWdodD0iMTkiIHZpZXdCb3g9IjAgMCAxOSAxOSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGQ9Ik03LjA4MTE5IDAuMjIzNDM0QzguOTkxNjkgLTAuMjA4MTY3IDEwLjk5MTMgLTAuMDExMjE5NCAxMi43ODA0IDAuNzg1OTM0QzEzLjE1ODQgMC45NTQ2MjQgMTMuMzI4NiAxLjM5ODAzIDEzLjE2MDMgMS43NzYxN0MxMi45OTE3IDIuMTU0MTkgMTIuNTQ4MiAyLjMyNDI0IDEyLjE3MDEgMi4xNTYwNUMxMC42NzY0IDEuNDkwNTIgOS4wMDcyNiAxLjMyNiA3LjQxMjI1IDEuNjg2MzJDNS44MTcxNyAyLjA0NjcxIDQuMzgwOTcgMi45MTI5NiAzLjMxODUgNC4xNTYwNUMyLjI1NjIzIDUuMzk5MDEgMS42MjQ0MSA2Ljk1MjI5IDEuNTE2NzQgOC41ODM3OUMxLjQwOTI0IDEwLjIxNTQgMS44MzE4NCAxMS44MzkgMi43MjE4MiAxMy4yMTA3QzMuNjExNzkgMTQuNTgyMiA0LjkyMTY0IDE1LjYyOTQgNi40NTUyMSAxNi4xOTYxQzcuOTg5MDIgMTYuNzYyNiA5LjY2NTUzIDE2LjgxODkgMTEuMjMzNSAxNi4zNTUzQzEyLjgwMTYgMTUuODkxNiAxNC4xNzgzIDE0LjkzMzUgMTUuMTU3NCAxMy42MjM4QzE2LjEzNjQgMTIuMzE0MiAxNi42NjYxIDEwLjcyMjcgMTYuNjY3MSA5LjA4NzY5TDE4LjE2NzEgOS4wODg2N0MxOC4xNjU4IDExLjA0NzEgMTcuNTMxMiAxMi45NTM2IDE2LjM1ODUgMTQuNTIyM0MxNS4xODU5IDE2LjA5MDcgMTMuNTM3MyAxNy4yMzg0IDExLjY1OTMgMTcuNzkzN0M5Ljc4MTEgMTguMzQ5MSA3Ljc3MjkzIDE4LjI4MiA1LjkzNTY4IDE3LjYwMzNDNC4wOTg1IDE2LjkyNDYgMi41MjkxMiAxNS42NzAxIDEuNDYzMDMgMTQuMDI3MUMwLjM5NzAzNSAxMi4zODQxIC0wLjEwOTEwOSAxMC40Mzk1IDAuMDE5NjY4MyA4LjQ4NTE1QzAuMTQ4NjA3IDYuNTMwOCAwLjkwNjMyMyA0LjY3MDMzIDIuMTc4ODUgMy4xODE0NEMzLjQ1MTM2IDEuNjkyNjggNS4xNzA4OCAwLjY1NTE2MiA3LjA4MTE5IDAuMjIzNDM0WiIgZmlsbD0iIzIyQTQ3NSIvPg0KPHBhdGggZD0iTTE2Ljg4NTkgMS44OTA0M0MxNy4xNzg2IDEuNTk3NTMgMTcuNjUzNCAxLjU5Nzg0IDE3Ljk0NjQgMS44OTA0M0MxOC4yMzkzIDIuMTgzMTYgMTguMjQwMSAyLjY1Nzk2IDE3Ljk0NzQgMi45NTA5N0w5LjYxMzQyIDExLjI5MjhDOS40NzI4MiAxMS40MzMzIDkuMjgxOTYgMTEuNTEyNCA5LjA4MzE1IDExLjUxMjVDOC44ODQzMiAxMS41MTI1IDguNjkzNDggMTEuNDMzMyA4LjU1Mjg3IDExLjI5MjhMNi4wNTI4NyA4Ljc5Mjc3QzUuNzYwMTQgOC40OTk5IDUuNzYwMTEgOC4wMjUwOCA2LjA1Mjg3IDcuNzMyMjJDNi4zNDU3MiA3LjQzOTM3IDYuODIwNTEgNy40Mzk0NiA3LjExMzQyIDcuNzMyMjJMOS4wODIxNyA5LjcwMDk3TDE2Ljg4NTkgMS44OTA0M1oiIGZpbGw9IiMyMkE0NzUiLz4NCjxwYXRoIGQ9Ik0xNy40MTcxIDcuNTcxMDlDMTcuODMxIDcuNTcxNDQgMTguMTY3IDcuOTA3MTYgMTguMTY3MSA4LjMyMTA5VjkuMDg4NjdMMTcuNDE3MSA5LjA4NzY5SDE2LjY2NzFWOC4zMjEwOUMxNi42NjcyIDcuOTA2OTQgMTcuMDAzIDcuNTcxMDkgMTcuNDE3MSA3LjU3MTA5WiIgZmlsbD0iIzIyQTQ3NSIvPg0KPC9zdmc+) no-repeat 8px center;padding:4px 4px 4px 30px}.doboard_task_widget-bottom-is-fixed-task-block{text-align:center}.doboard_task_widget-bottom-is-fixed-task{background:#f3f6f9;color:#1c7857;display:inline-block;border-radius:10px;padding:5px 8px;margin:0 auto}.doboard_task_widget-task_row-green{background:#f3f6f9}.doboard_task_widget-task_row-green .doboard_task_widget-description_container{border-bottom:1px solid #e5e5e5}.doboard_task_widget_return_to_all{display:flex;gap:8px;flex-direction:row;-moz-flex-direction:row;align-content:center;flex-wrap:wrap}.doboard_task_widget-task_title-last_update_time{font-family:'SpotFix Inter',Inter,serif;font-weight:400;font-style:normal;font-size:11px;leading-trim:NONE;line-height:100%}.doboard_task_widget-task_title_public_status_img{opacity:50%;margin-left:5px;scale:90%}.doboard_task_widget-description-textarea{resize:none}.doboard_task_widget-switch_row{display:flex;align-items:center;gap:12px;margin:16px 0;justify-content:space-between}.doboard_task_widget-switch-label{font-weight:600;font-size:16px;height:24px;align-content:center}.doboard_task_widget-switch{position:relative;display:inline-block;width:44px;height:24px;flex-shrink:0}.doboard_task_widget-switch input{opacity:0;width:0;height:0}.doboard_task_widget-slider{position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background-color:#ccc;border-radius:24px;transition:.2s}.doboard_task_widget-slider:before{position:absolute;content:"";height:20px;width:20px;left:2px;bottom:2px;background-color:#fff;border-radius:50%;transition:.2s}.doboard_task_widget-switch input:checked+.doboard_task_widget-slider{background-color:#65d4ac}.doboard_task_widget-switch input:checked+.doboard_task_widget-slider:before{transform:translateX(20px)}.doboard_task_widget-switch-img{width:24px;height:24px;flex-shrink:0}.doboard_task_widget-switch-center{display:flex;gap:2px;flex-direction:column;-moz-flex-direction:column;flex:1 1 auto;min-width:0}.doboard_task_widget-switch-desc{display:block;font-size:12px;color:#707a83;margin:0;line-height:1.2;max-width:180px;word-break:break-word}.doboard_task_widget-concrete_issue-day_content{display:flex;flex-direction:column;-moz-flex-direction:column}.doboard_task_widget-concrete_issue_day_content-month_day{text-align:center;font-weight:400;font-size:12px;line-height:100%;padding:8px;opacity:.75}.doboard_task_widget-concrete_issue_day_content-messages_wrapper{display:flex;flex-direction:column;-moz-flex-direction:column}.doboard_task_widget-comment_data_wrapper{display:flex;flex-direction:row;-moz-flex-direction:row;margin-bottom:15px;align-items:flex-end}.doboard_task_widget-comment_text_container{position:relative;width:calc(100% - 44px - 5px);height:auto;margin-left:5px;background:#f3f6f9;border-radius:16px}.doboard_task_widget-comment_text_container:after{content:"";position:absolute;bottom:0;left:-5px;width:13px;height:19px;background-image:url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAxMyAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTAuMTEyNTggMTkuMDMzNEM1LjI5NDg2IDE5LjgyMDEgMTAuNjEwNSAxNy45NzQxIDEyLjI3MTUgMTYuMTcxM0MxMi4yNzE1IDE2LjE3MTMgMTAuOTYyMyAtMi43ODEyNCA1LjA5NTU0IDAuMzQ5MDc5QzUuMDc0NCAxLjYxNDU0IDUuMDk1NTQgNS45OTQ5IDUuMDk1NTQgNi43NDA2OUM1LjA5NTU0IDE3LjA2NjIgLTAuODg0MDEyIDE4LjQ0MDEgMC4xMTI1OCAxOS4wMzM0WiIgZmlsbD0iI0YzRjZGOSIvPgo8L3N2Zz4K)}.doboard_task_widget-comment_data_owner .doboard_task_widget-comment_text_container{background:#ebfaf4}.doboard_task_widget-comment_data_owner .doboard_task_widget-comment_text_container:after{background-image:url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAxMyAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTAuMTEyNTggMTkuMDMzNEM1LjI5NDg2IDE5LjgyMDEgMTAuNjEwNSAxNy45NzQxIDEyLjI3MTUgMTYuMTcxM0MxMi4yNzE1IDE2LjE3MTMgMTAuOTYyMyAtMi43ODEyNCA1LjA5NTU0IDAuMzQ5MDc5QzUuMDc0NCAxLjYxNDU0IDUuMDk1NTQgNS45OTQ5IDUuMDk1NTQgNi43NDA2OUM1LjA5NTU0IDE3LjA2NjIgLTAuODg0MDEyIDE4LjQ0MDEgMC4xMTI1OCAxOS4wMzM0WiIgZmlsbD0iI2ViZmFmNCIvPgo8L3N2Zz4K)}.doboard_task_widget-comment_body,.doboard_task_widget-comment_time{position:relative;z-index:1}.doboard_task_widget-comment_body{padding:6px 8px;min-height:30px}.doboard_task_widget-comment_body strong{font-variation-settings:"wght" 700}.doboard_task_widget-comment_body blockquote{margin:0;border-left:3px solid #22a475}.doboard_task_widget-comment_body blockquote p{margin:0 10px}.doboard_task_widget-comment_body details .mce-accordion-body{padding-left:20px}.doboard_task_widget-comment_body details .mce-accordion-summary{background:url("data:image/svg+xml;charset=utf-8,%3Csvg transform='rotate(180 0 0)' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' style='enable-background:new 0 0 20 20' xml:space='preserve'%3E%3Cpath d='M10 13.3c-.2 0-.4-.1-.6-.2l-5-5c-.3-.3-.3-.9 0-1.2.3-.3.9-.3 1.2 0l4.4 4.4 4.4-4.4c.3-.3.9-.3 1.2 0 .3.3.3.9 0 1.2l-5 5c-.2.2-.4.2-.6.2z'/%3E%3C/svg%3E") no-repeat 0;padding-left:20px}.doboard_task_widget-comment_body .mce-accordion[open] .mce-accordion-summary{background:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' style='enable-background:new 0 0 20 20' xml:space='preserve'%3E%3Cpath d='M10 13.3c-.2 0-.4-.1-.6-.2l-5-5c-.3-.3-.3-.9 0-1.2.3-.3.9-.3 1.2 0l4.4 4.4 4.4-4.4c.3-.3.9-.3 1.2 0 .3.3.3.9 0 1.2l-5 5c-.2.2-.4.2-.6.2z'/%3E%3C/svg%3E") no-repeat 0}.doboard_task_widget-comment_body details .mce-accordion-summary::marker{content:""}.doboard_task_widget-comment_body pre{border:1px solid #d6dde3;border-left-width:8px;border-radius:4px;padding:13px 16px 14px 12px;white-space:pre-wrap}.doboard_task_widget-comment_time{font-weight:400;font-size:11px;opacity:.8;position:absolute;bottom:6px;right:6px}.doboard_task_widget-comment_body-img-strict{max-width:-webkit-fill-available;height:100px;margin-right:5px}.doboard_task_widget-send_message{border-top:1px solid #bbc7d1;position:sticky;background:#fff;bottom:0;z-index:4}.doboard_task_widget-send_message_elements_wrapper{display:flex;flex-direction:row;-moz-flex-direction:row;align-content:center;flex-wrap:nowrap;justify-content:space-between;align-items:end}.doboard_task_widget-send_message_elements_wrapper img{margin:0}.doboard_task_widget-send_message_input_wrapper{position:relative;display:inline-grid;align-items:center;justify-items:center;flex-grow:1;padding:0 6px}.doboard_task_widget-send_message_input_wrapper textarea{position:relative;width:100%;height:37px;border:none;outline:0;box-shadow:none;border-radius:24px;background:#f3f6f9;resize:none;margin-bottom:0!important;transition:height .2s ease-in-out;padding:8px;box-sizing:border-box}.doboard_task_widget-send_message_input_wrapper textarea.high{height:170px}.doboard_task_widget-send_message_input_wrapper textarea:focus{background:#f3f6f9;border-color:#007bff;outline:0}.doboard_task_widget-send_message_button{display:inline-grid;border:none;cursor:pointer;padding:0;width:100%;align-items:center;margin:20px 0 0 0}.doboard_task_widget-send_message_paperclip{display:inline-grid;border:none;background:0 0;cursor:pointer;padding:0;align-items:center;margin:0}.doboard_task_widget-send_message_button:hover,.doboard_task_widget-send_message_paperclip:hover rect{fill:#45a049}.doboard_task_widget-send_message_button:active,.doboard_task_widget-send_message_paperclip:active{transform:scale(.98)}.doboard_task_widget-spinner_wrapper_for_containers{display:flex;justify-content:center;align-items:center;min-height:60px;width:100%}.spotfix_doboard_task_widget_url{background-color:#d6dde3;padding:12px 16px;display:none}.doboard_task_widget-spinner_for_containers{width:40px;height:40px;border-radius:50%;background:conic-gradient(transparent,#1c7857);mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#fff 0);animation:spin 1s linear infinite}.doboard_task_widget-create_issue{padding:10px}.doboard_task_widget__file-upload__wrapper{display:none;border:1px solid #bbc7d1;margin-top:14px;padding:0 10px 10px;border-radius:4px}.doboard_task_widget__file-upload__list-header{text-align:left;font-size:.9em;margin:5px 0;color:#444c529e}.doboard_task_widget__file-upload__file-input-button{display:none}.doboard_task_widget__file-upload__file-list{border:1px solid #ddd;border-radius:5px;padding:6px;max-height:200px;overflow-y:auto;background:#f3f6f9}.doboard_task_widget__file-upload__file-item{display:flex;justify-content:space-between;align-items:center;padding:4px;border-bottom:1px solid #bbc7d16b}.doboard_task_widget__file-upload__file-item:last-child{border-bottom:none}.doboard_task_widget__file-upload__file_info{display:inline-flex;align-items:center}.doboard_task_widget__file-upload__file-name{font-weight:700;font-size:.9em}.doboard_task_widget__file-upload__file-item-content{width:100%}.doboard_task_widget__file-upload__file_size{color:#666;font-size:.8em;margin-left:6px}.doboard_task_widget__file-upload__remove-btn{background:#22a475;color:#fff;border:none;border-radius:3px;cursor:pointer}.doboard_task_widget__file-upload__error{display:block;margin:7px 0 0;padding:7px;border-radius:4px;background:#fdd;border:1px solid #cf6868}.doboard_task_widget-show_button{position:fixed;background:#1c7857;color:#fff;padding:8px 12px;border-radius:4px;font-size:14px;z-index:10000;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3);transform:translate(-50%,-100%);margin-top:-8px;white-space:nowrap;border:none;font-family:inherit}@keyframes spin{to{transform:rotate(1turn)}}@media (max-width:480px){.doboard_task_widget{position:fixed;right:0;top:auto;bottom:0;margin:0 20px 20px;box-sizing:border-box;transform:translateZ(0);-moz-transform:translateZ(0);will-change:transform;max-height:90vh}.doboard_task_widget-header{padding:8px}.doboard_task_widget-issue-title{max-width:70px}.doboard_task_widget-container{width:100%;max-width:290px;min-width:290px;margin:0 auto;max-height:90vh}.doboard_task_widget-container-maximize{width:100%;max-width:290px;margin:0 auto;max-height:90vh}.doboard_task_widget-content{height:auto;max-height:100%;min-height:100%;scrollbar-width:none}.doboard_task_widget-content::-webkit-scrollbar{display:none}.doboard_task_widget-all_issues-container,.doboard_task_widget-concrete_issues-container{max-height:80vh}}@supports (-webkit-overflow-scrolling:touch){.doboard_task_widget{position:fixed}}.doboard_task_widget_tasks_list{background-color:#fff;position:sticky;bottom:0;height:38px;min-height:24px;display:flex;flex-direction:column-reverse;align-items:center;padding-bottom:8px}#doboard_task_widget-user_menu-logout_button{display:inline-flex;align-items:center}.doboard_task_widget-text_selection{position:relative;display:inline-block}.doboard_task_widget-see-task{cursor:pointer;text-decoration:underline}.doboard_task_widget-text_selection_tooltip{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);background:#fff;color:#000;padding:4px 8px;border-radius:4px;font-size:12px;white-space:nowrap;font-weight:500;z-index:9000;border:1px solid #bbc7d1;margin-bottom:8px}.doboard_task_widget-text_selection_tooltip::after{content:'';position:absolute;top:100%;left:50%;transform:translateX(-50%);border:5px solid transparent;border-top-color:#fff}.doboard_task_widget-text_selection_tooltip::before{content:'';position:absolute;top:100%;left:50%;transform:translateX(-50%);border:6px solid transparent;border-top-color:#bbc7d1;z-index:-1}.doboard_task_widget-text_selection_tooltip_icon{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB4PSIwcHgiIHk9IjBweCINCgkgdmlld0JveD0iMCAwIDEwMyAxMDAiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDEwMyAxMDA7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4NCjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+DQoJLnN0MHtmaWxsLXJ1bGU6ZXZlbm9kZDtjbGlwLXJ1bGU6ZXZlbm9kZDtmaWxsOiMxNzcyNTA7fQ0KPC9zdHlsZT4NCjxwYXRoIGNsYXNzPSJzdDAiIGQ9Ik01MywwSDB2MTAwaDMwLjJINTNDMTE5LjYsMTAwLDExOS42LDAsNTMsMHogTTMwLjIsMTAwYy0xNi42LDAtMzAtMTMuNC0zMC0zMHMxMy40LTMwLDMwLTMwDQoJYzE2LjYsMCwzMCwxMy40LDMwLDMwUzQ2LjgsMTAwLDMwLjIsMTAweiIvPg0KPC9zdmc+DQo=);background-repeat:no-repeat;width:22px;height:22px;margin:5px 3px}.doboard_task_widget-text_selection_tooltip_element{display:flex;justify-content:space-between}.doboard_task_widget-content .tox .tox-toolbar__group{padding:0 8px!important}.doboard_task_widget-spotfix-editor .tox-tinymce{border:none!important}.doboard_task_widget-content .tox-tinymce{border:1px solid #bbc7d1;border-radius:4px}.doboard_task_widget-content ol,.doboard_task_widget-content ul{margin:0 0 0 1em!important}.toggle{position:relative;display:inline-block;width:46px;min-width:46px;height:20px}.toggle input{opacity:0;width:0;height:0;position:absolute}.slider{position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background-color:#d6dde3;border-radius:24px;transition:.3s;height:14px;width:37px}.slider:before{content:"";position:absolute;height:20px;width:20px;top:-3px;left:-2px;background-color:#fff;border-radius:50%;transition:.3s;box-shadow:0 0 4px rgba(0,0,0,.21)}input:checked+.slider{background-color:#65d4AC80}input:checked+.slider:before{transform:translateX(20px);box-shadow:none;background-color:#65d4ac}.logout_button{font-weight:500;font-size:14px;color:#707a83;cursor:pointer}.doboard_task_widget-forgot_password,.doboard_task_widget-on_phantom_login_page,.doboard_task_widget-show_login_form{display:inline-block;cursor:pointer;color:#2f68b7;margin-bottom:0}.doboard_task_widget-forgot_password{margin-bottom:20px}.doboard_task_widget-login-is-invalid{color:red}.doboard_task_widget-forgot_password_form-menu,.doboard_task_widget-input-container-login-menu{margin:20px}.doboard_task_widget-bottom-eye-icon{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:20px;height:20px;background:#fff url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHg9IjBweCIgeT0iMHB4Ig0KCSB2aWV3Qm94PSIwIDAgMjAgMjAiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDIwIDIwOyIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+DQo8cGF0aCBkPSJNMTAsMTcuNGMtNi4yLDAtOS43LTYuOC05LjgtNy4xYy0wLjEtMC4yLTAuMS0wLjUsMC0wLjdDMC4zLDkuNCwzLjgsMi42LDEwLDIuNmM2LjIsMCw5LjcsNi44LDkuOCw3LjENCgljMC4xLDAuMiwwLjEsMC41LDAsMC43QzE5LjcsMTAuNiwxNi4yLDE3LjQsMTAsMTcuNHogTTEuNywxMGMwLjgsMS4zLDMuNyw1LjksOC4zLDUuOWM0LjYsMCw3LjYtNC42LDguMy01LjkNCgljLTAuOC0xLjMtMy43LTUuOS04LjMtNS45QzUuNCw0LjEsMi40LDguNywxLjcsMTB6IE0xMCwxMy4zYy0xLjgsMC0zLjMtMS41LTMuMy0zLjNTOC4yLDYuOCwxMCw2LjhzMy4zLDEuNSwzLjMsMy4zDQoJUzExLjgsMTMuMywxMCwxMy4zeiBNMTAsOC4zQzksOC4zLDguMyw5LDguMywxMFM5LDExLjgsMTAsMTEuOHMxLjgtMC44LDEuOC0xLjhTMTEsOC4zLDEwLDguM3oiLz4NCjwvc3ZnPg0K) no-repeat center center;background-size:16px 16px;cursor:pointer;border-radius:50%;transition:all .2s ease;z-index:10}.doboard_task_widget-bottom-eye-off-icon{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:20px;height:20px;background:#fff url(data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIGlkPSJMYXllcl8xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB4PSIwcHgiIHk9IjBweCINCgkgdmlld0JveD0iMCAwIDIwIDIwIiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCAyMCAyMDsiIHhtbDpzcGFjZT0icHJlc2VydmUiPg0KPHBhdGggY2xhc3M9InN0MCIgZD0iTTE2LjgsMTMuMmMwLjEsMC4xLDAuMywwLjIsMC41LDAuMmMwLDAsMCwwLDAsMGMwLjIsMCwwLjQtMC4xLDAuNS0wLjNjMC43LTAuOSwxLjQtMS44LDEuOS0yLjgNCgljMC4xLTAuMiwwLjEtMC41LDAtMC43Yy0wLjEtMC4zLTMuNi03LjEtOS44LTcuMWMwLDAsMCwwLDAsMGMtMC42LDAtMS4zLDAuMS0xLjksMC4yQzcuOCwyLjksNy42LDMuMSw3LjUsMy4zczAsMC41LDAuMiwwLjcNCglMMTYuOCwxMy4yeiBNMTAsNC4xYzQuNiwwLDcuNiw0LjYsOC4zLDUuOWMtMC4zLDAuNS0wLjYsMS0xLDEuNUw5LjksNC4xQzkuOSw0LjEsMTAsNC4xLDEwLDQuMXogTTE5LjcsMTguNmwtNC4yLTQuMkw1LjYsNC41DQoJYzAsMCwwLDAsMCwwTDEuNCwwLjNDMS4xLDAsMC42LDAsMC4zLDAuM1MwLDEuMSwwLjMsMS40TDMuOSw1QzIuNCw2LjMsMS4xLDcuOSwwLjIsOS42Yy0wLjEsMC4yLTAuMSwwLjUsMCwwLjcNCgljMC4xLDAuMywzLjYsNy4xLDkuOSw3LjFjMS43LDAsMy40LTAuNSw0LjktMS41bDMuOCwzLjhjMC4xLDAuMSwwLjMsMC4yLDAuNSwwLjJzMC40LTAuMSwwLjUtMC4yQzIwLDE5LjQsMjAsMTguOSwxOS43LDE4LjZ6DQoJIE04LjMsOS40bDIuMywyLjNjLTAuMiwwLjEtMC40LDAuMS0wLjYsMC4xYy0wLjIsMC0wLjUsMC0wLjctMC4xYy0wLjItMC4xLTAuNC0wLjItMC42LTAuNGMtMC4yLTAuMi0wLjMtMC40LTAuNC0wLjYNCgljLTAuMS0wLjItMC4xLTAuNS0wLjEtMC43QzguMiw5LjgsOC4yLDkuNiw4LjMsOS40eiBNMTAsMTUuOWMtNC42LDAtNy42LTQuNi04LjMtNS45YzAuOS0xLjUsMi0yLjgsMy4zLTMuOWwyLjIsMi4yDQoJQzcuMSw4LjQsNyw4LjYsNyw4LjdDNi44LDkuMSw2LjcsOS42LDYuNywxMGMwLDAuNCwwLjEsMC45LDAuMiwxLjNjMC4yLDAuNCwwLjQsMC44LDAuNywxLjFjMC4zLDAuMywwLjcsMC42LDEuMSwwLjcNCgljMC40LDAuMiwwLjgsMC4yLDEuMywwLjJjMC40LDAsMC45LTAuMSwxLjMtMC4zYzAuMi0wLjEsMC4zLTAuMiwwLjUtMC4zbDIuMSwyLjFDMTIuNiwxNS41LDExLjMsMTUuOSwxMCwxNS45eiIvPg0KPC9zdmc+DQo=) no-repeat center center;background-size:16px 16px;cursor:pointer;border-radius:50%;transition:all .2s ease;opacity:.5;z-index:10}.doboard_task_widget-input-container-textarea{position:relative}.doboard_task_widget-field-textarea-label{position:absolute;left:10px;top:10px;padding:0 5px;color:#666;background-color:#fff;transition:.2s ease all;pointer-events:none}.doboard_task_widget-input-container-textarea .doboard_task_widget-field~label{top:-10px;left:14px;font-size:10px;color:#252a2f}.doboard_task_widget-concrete_issue .tox-tinymce .tox-toolbar__group{display:inline-flex!important;width:100%!important;justify-content:space-evenly}.doboard_task_widget-task_title-text{margin-right:6px}.doboard_task_widget-commentsIndicator{width:22px;height:22px;border-radius:50%;color:#fff;font-weight:400;font-size:11px;display:inline-flex;justify-content:center;align-items:center}.doboard_task_widget-visibility-toggle{display:flex;justify-content:space-between;align-items:center;min-width:270px;max-width:420px;margin-top:4px;margin-bottom:16px}.doboard_task_widget-require_full_registration{padding:16px;background-color:#65d4ac;border-radius:8px;margin-bottom:12px}.doboard_task_widget-require_full_registration-title{color:#252a2f;font-weight:500}.doboard_task_widget-auth-inputs-container{display:block;margin-bottom:8px}.doboard_task_widget-auth-inputs-container-maximized{display:flex;justify-content:space-between}.doboard_task_widget-container-maximize .doboard_task_widget-auth-inputs-container{display:flex;justify-content:space-between}.doboard_task_widget-container-maximize .doboard_task_widget-auth-inputs-container .doboard_task_widget-input-container{flex-grow:1}.doboard_task_widget-container-maximize .doboard_task_widget-auth-inputs-container #doboard_task_widget-user_name{margin-right:24px}.doboard_task_widget-container-maximize .doboard_task_widget-auth-inputs-container #doboard_task_widget-user_password{margin-right:24px}.doboard_task_widget-auth-inputs-container-maximized .doboard_task_widget-input-container{flex-grow:1}.doboard_task_widget-container-maximize .doboard_task_widget-auth-inputs-container .doboard_task_widget-input-container{margin-bottom:0}.doboard_task_widget-input-container-phantom{display:flex;flex-direction:column}.doboard_task_widget-auth-inputs-container-maximized #doboard_task_widget-user_name{margin-right:24px}.doboard_task_widget-auth-inputs-container-maximized #doboard_task_widget-user_password{margin-left:24px}.hidden-container{visibility:hidden!important;width:0!important;flex-grow:0!important;margin:0!important}.task-link{overflow-wrap:break-word}.doboard_task_widget-task_menu-item-viewers{display:flex;align-items:center;padding:0 16px;flex-direction:column;height:fit-content;padding-top:8px;max-height:200px;overflow:auto}#spotfix_widget-task-menu_name{color:#252a2f;font-size:16px;font-weight:500;display:inline-flex}#spotfix_widget-task-menu_users{font-size:12px;font-weight:400;color:#707a83}.spotfix_widget-task-menu_user{width:100%;display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.spotfix_widget-task-menu_user img{height:24px;width:24px;border-radius:50%;margin-right:12px}.spotfix_widget-task-menu_user>:first-child{font-weight:400;font-size:14px;color:#000;display:inline-flex;align-items:center}.spotfix_widget-task-menu_user>:last-child{color:#40484f;font-size:12px;font-weight:400}.doboard_task_widget-comment_attachments{padding:8px 8px 30px 8px;display:flex;flex-direction:column;flex-wrap:nowrap;overflow-x:auto;gap:6px;scrollbar-width:thin;scrollbar-color:#bbc7d1 transparent;margin-bottom:2px}.doboard_task_widget-comment_attachments::-webkit-scrollbar{height:4px}.doboard_task_widget-comment_attachments::-webkit-scrollbar-track{background:0 0}.doboard_task_widget-comment_attachments::-webkit-scrollbar-thumb{background-color:#bbc7d1;border-radius:2px}.doboard_task_widget-attachment_item{display:flex}.doboard_task_widget-attachment_url{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;background:rgba(255,255,255,.8);border-radius:4px;text-decoration:none;color:#40484f!important;font-size:11px;transition:background-color .2s ease;border:1px solid #bbc7d1;flex-shrink:0;white-space:nowrap}.doboard_task_widget-attachment_item:hover{background:#fff;text-decoration:none}.doboard_task_widget-attachment_icon{display:flex;align-items:center;justify-content:center;flex-shrink:0;width:12px;height:12px}.doboard_task_widget-attachment_filename{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#40484f}.doboard_task_widget-attachment_item.image-attachment{cursor:pointer}.doboard_task_widget-attachment_item:not(.image-attachment){cursor:pointer}.doboard_task_widget-attachment_item.image-attachment img{width:64px;height:64px;object-fit:cover;border-radius:4px;border:1px solid #bbc7d1;transition:transform .2s ease,box-shadow .2s ease}.doboard_task_widget-attachment_item.image-attachment:hover img{transform:scale(1.1);box-shadow:0 2px 8px rgba(0,0,0,.15)}.doboard_task_widget-lightbox{position:fixed;top:0;left:0;width:100%;height:100%;z-index:99999;display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .3s ease,visibility .3s ease}.doboard_task_widget-lightbox.active{opacity:1;visibility:visible}.doboard_task_widget-lightbox-overlay{position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.85);cursor:pointer}.doboard_task_widget-lightbox-content{position:relative;max-width:90vw;max-height:90vh;z-index:1}.doboard_task_widget-lightbox-image{max-width:90vw;max-height:90vh;object-fit:contain;border-radius:4px;box-shadow:0 4px 20px rgba(0,0,0,.5)}.doboard_task_widget-lightbox-close{position:absolute;top:20px;right:20px;width:40px;height:40px;background:rgba(255,255,255,.8);border:none;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s ease;z-index:2}.doboard_task_widget-lightbox-close:hover{background:rgba(255,255,255,.6)}.doboard_task_widget-lightbox-close img{width:24px;height:24px}.doboard_task_widget-finished_tasks_header{display:flex;justify-content:space-between;align-items:center;padding:16px 15px;cursor:pointer;background-color:#f3f6f9;transform:scaleY(1.1)}.doboard_task_widget-finished_tasks_header:hover{background-color:#f3f6f9}.doboard_task_widget-finished_tasks_title{font-weight:500;font-size:14px;color:#252a2f}.doboard_task_widget-finished_tasks_chevron{display:flex;align-items:center;justify-content:center;transition:transform .3s ease}.doboard_task_widget-finished_tasks_header.expanded .doboard_task_widget-finished_tasks_chevron{transform:rotate(180deg)}.doboard_task_widget-finished_tasks_container{background:#f3f6f9;max-height:0;overflow:hidden;transition:max-height .3s ease-out}.doboard_task_widget-finished_tasks_container.expanded{max-height:max-content;transition:max-height .5s ease-in;padding-bottom:4px}#spotfix_doboard_task_widget_url{display:flex;justify-content:center}#spotfix_doboard_task_widget_url span{color:#707a83;font-weight:400;font-size:12px}#spotfix_widget_task_send_message_container span{color:#40484f;font-weight:400;font-size:16px;display:inline-flex;justify-content:center;align-items:center;padding:0 32px 0 32px;text-align:center}.spotfix-draganddrop-trigger{position:absolute;left:-8px;transform:translateX(-50%);width:16px;height:32px;background-color:rgba(255,255,255,.9);border-bottom-left-radius:4px;border-top-left-radius:4px;display:flex;align-items:center;justify-content:center;cursor:grab;opacity:0;transition:opacity .2s ease;z-index:1000}.spotfix-draganddrop-trigger-left{position:absolute;right:-24px;transform:translateX(-50%);width:16px;height:32px;background-color:rgba(255,255,255,.9);border-bottom-right-radius:4px;border-top-right-radius:4px;display:flex;align-items:center;justify-content:center;cursor:grab;opacity:0;transition:opacity .2s ease;z-index:1000}.spotfix-draganddrop-trigger img{width:fit-content;height:fit-content}.spotfix-draganddrop-trigger-left img{width:fit-content;height:fit-content}.doboard_task_widget-user_menu-item button{cursor:pointer;background:0 0;text-transform:none;margin:0;padding:0;color:#707a83;text-decoration:underline}.doboard_task_widget-user_menu-item button:hover{color:#000;text-decoration:none}.doboard_task_widget-issues_list_empty button{cursor:pointer;background:0 0;text-transform:none;margin:0;padding:0;color:#2f68b7;text-decoration:underline}@media (max-width:480px){.left_mobile{right:unset!important;left:-20px}.left_mobile .doboard_task_widget-wrap{right:-30px!important}.left_mobile .wrap_review{right:-130px!important}}.left_mobile .doboard_task_widget-wrap{right:-50px}.doboard_task_widget-comment_time a{text-decoration:none;color:inherit}.doboard_task_widget-comment_time a:hover{text-decoration:none;color:#000}.doboard_task_widget-logged-user-name img{margin-right:8px;width:28px;height:28px;border-radius:50%}#openUserMenuButton img{width:22px;height:22px;border-radius:50%}.doboard_task_widget-lightbox-text{display:none;align-items:center;justify-content:center;position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:999999}.doboard_task_widget-lightbox-text.active{display:flex}.doboard_task_widget-lightbox-text-overlay{position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.7);cursor:pointer}.doboard_task_widget-lightbox-text-wrapper{position:relative;width:80vw;height:85vh;max-width:1200px;z-index:10001}.doboard_task_widget-lightbox-text-close{position:absolute;top:-55px;right:-55px;cursor:pointer;border:none;background:rgba(255,255,255,.5);border-radius:50%;padding:6px;display:flex;align-items:center;justify-content:center;transition:background-color .2s ease}.doboard_task_widget-lightbox-text-close:hover{background:rgba(255,255,255,.8)}.doboard_task_widget-lightbox-text-close img{width:20px;height:20px}.doboard_task_widget-lightbox-text-content{width:100%;height:100%;background:#fff;border-radius:8px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.3)}.doboard_task_widget-lightbox-text-header{padding:10px 16px;background:#f8f9fa;border-bottom:1px solid #e0e0e0;font-family:sans-serif;font-size:13px;color:#555;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.doboard_task_widget-lightbox-text-editor{flex-grow:1;width:100%;position:relative}.spotfix-tinymce-wrapper iframe.spotfix-tinymce-iframe{display:block!important;width:100%!important;max-width:none!important;min-width:0!important;margin:0!important;top:auto!important;right:auto!important;bottom:auto!important;left:auto!important;box-sizing:border-box!important}.doboard_task_widget-tech_data{margin:8px 0 4px;color:#40484f;font-size:14px;line-height:20px}.doboard_task_widget-tech_data-main{display:flex;align-items:center;gap:4px}.doboard_task_widget-tech_data-option{display:inline-flex;align-items:center;gap:8px;margin:0;padding:0;color:#40484f;font-size:14px;line-height:20px;font-weight:400;cursor:pointer;user-select:none}.doboard_task_widget-tech_data-option input[type=checkbox]{-webkit-appearance:checkbox;appearance:auto;width:16px;height:16px;margin:0;padding:0;flex-shrink:0;accent-color:#22a475;cursor:pointer}.doboard_task_widget-tech_data-option input[type=checkbox]:disabled,.doboard_task_widget-tech_data-option input[type=checkbox]:disabled+span{cursor:default;opacity:.5}.doboard_task_widget-tech_data-chevron,.doboard_task_widget-tech_data-chevron:active,.doboard_task_widget-tech_data-chevron:focus,.doboard_task_widget-tech_data-chevron:hover{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;margin:0;padding:0;border:none;border-radius:4px;background:0 0;box-shadow:none;outline:0;cursor:pointer}.doboard_task_widget-tech_data-chevron{transition:transform .15s ease}.doboard_task_widget-tech_data-chevron:hover{transform:scale(1.15)}.doboard_task_widget-tech_data-chevron:hover::before{border-color:#000}.doboard_task_widget-tech_data-chevron:focus-visible{outline:2px solid #22a475;outline-offset:1px}.doboard_task_widget-tech_data-chevron::before{content:'';width:6px;height:6px;margin-top:-3px;border-right:1.5px solid #40484f;border-bottom:1.5px solid #40484f;transform:rotate(45deg);transition:transform .2s ease,margin .2s ease}.doboard_task_widget-tech_data.expanded .doboard_task_widget-tech_data-chevron::before{margin-top:3px;transform:rotate(-135deg)}.doboard_task_widget-tech_data-options{display:none;flex-direction:column;gap:6px;padding:6px 0 0 24px}.doboard_task_widget-tech_data.expanded .doboard_task_widget-tech_data-options{display:flex}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__file_info{min-width:0}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__file-name{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__file_size{flex-shrink:0;white-space:nowrap}.doboard_task_widget__file-upload__thumb{width:24px;height:24px;margin-right:8px;flex-shrink:0;object-fit:cover;border:1px solid #bbc7d16b;border-radius:3px;cursor:pointer}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__edit-btn,.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__remove-btn{flex-shrink:0;width:28px;height:28px;margin:0;padding:0;border-radius:3px;font-size:15px;line-height:1;box-shadow:none;cursor:pointer}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__edit-btn{margin-right:4px;background:#fff;color:#22a475;border:1px solid #22a475}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__edit-btn:focus,.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__edit-btn:hover{background:#e9f6f1;color:#22a475}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__remove-btn{background:#22a475;color:#fff;border:none}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__remove-btn:focus,.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__remove-btn:hover{background:#1d8f66;color:#fff}.spotfix-image-editor{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:rgba(17,24,39,.92);font-family:'SpotFix Inter',Inter,sans-serif;font-size:14px;line-height:1.4;color:#fff;user-select:none;-webkit-user-select:none;outline:0;box-sizing:border-box}.spotfix-image-editor *,.spotfix-image-editor ::after,.spotfix-image-editor ::before{box-sizing:border-box}.spotfix-image-editor__toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;padding:10px 16px;background:#1f2937;border-bottom:1px solid #374151}.spotfix-image-editor__group{display:flex;align-items:center;gap:6px}.spotfix-image-editor__actions{margin-left:auto}.spotfix-image-editor__btn{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:34px;margin:0;padding:0 10px;background:0 0;color:#e5e7eb;border:1px solid #4b5563;border-radius:6px;font:inherit;font-weight:600;text-transform:none;box-shadow:none;cursor:pointer}.spotfix-image-editor__btn:hover:not(:disabled){background:#374151}.spotfix-image-editor__btn:disabled{opacity:.4;cursor:default}.spotfix-image-editor__btn svg{display:block;pointer-events:none}.spotfix-image-editor__btn--active{background:#22a475;border-color:#22a475;color:#fff}.spotfix-image-editor__btn--active:hover:not(:disabled){background:#1d8f66}.spotfix-image-editor__btn-primary{background:#22a475;border-color:#22a475;color:#fff}.spotfix-image-editor__btn-primary:hover:not(:disabled){background:#1d8f66}.spotfix-image-editor__color{width:24px;height:24px;margin:0;padding:0;border:2px solid #4b5563;border-radius:50%;box-shadow:none;cursor:pointer}.spotfix-image-editor__color--active{border-color:#fff;box-shadow:0 0 0 2px #22a475}.spotfix-image-editor__stage{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:16px;overflow:hidden}.spotfix-image-editor__canvas{display:block;max-width:100%;max-height:100%;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.5);touch-action:none}.spotfix-image-editor__text-input{position:absolute;min-width:160px;margin:0;padding:2px 4px;background:rgba(255,255,255,.15);border:1px dashed #fff;border-radius:3px;outline:0;font-family:'SpotFix Inter',Inter,Arial,sans-serif;font-weight:700;line-height:1.2;user-select:text;-webkit-user-select:text}`;
const SPOTFIX_DOBOARD_API_URL = 'https://api.doboard.com';
const SPOTFIX_API_READ_TIMEOUT = 10000;

/**
 * Makes an API call to the DoBoard endpoint with form data
 *
 * @param {Object} data - The data to send in the request
 * @param {string} method - The API method to call
 * @param {string|number} accountId - Optional account ID for the endpoint
 *
 * @return {Promise<Object>} The response data when operation_status is 'SUCCESS'
 */
const spotfixApiCall = async (data, method, accountId = undefined) => {
    if (!data || typeof data !== 'object') {
        throw new Error('Data must be a valid object');
    }

    if (!method || typeof method !== 'string') {
        throw new Error('Method must be a valid string');
    }

    if (accountId !== undefined && (typeof accountId !== 'string' && typeof accountId !== 'number')) {
        throw new Error('AccountId must be a string or number');
    }

    const formData = new FormData();
    for (const key in data) {
        if (data.hasOwnProperty(key)) {
            if (data[key] !== undefined && data[key] !== null) {
                formData.append(key, data[key]);
            }
        }
    }

    let endpointUrl;
    if (accountId !== undefined) {
        endpointUrl = `${SPOTFIX_DOBOARD_API_URL}/${accountId}/${method}`;
    } else {
        endpointUrl = `${SPOTFIX_DOBOARD_API_URL}/${method}`;
    }

    try {
        new URL(endpointUrl);
    } catch (error) {
        throw new Error(`Invalid endpoint URL: ${endpointUrl}`);
    }

    const isSessionChanged = method.endsWith('_get') && 'session_id' in data &&
        (data.session_id || '') !== (spotfixStorage.getItem('spotfix_session_id') || '');
    if (isSessionChanged) {
        throw new Error('The session was changed during the request');
    }

    const requestDbKey = getSpotfixDBKey();
    const controller = new AbortController();
    const abortTimer = method.endsWith('_get')
        ? setTimeout(() => controller.abort(), SPOTFIX_API_READ_TIMEOUT)
        : null;

    let response;
    let responseBody;
    try {
        try {
            response = await fetch(endpointUrl, {
                method: 'POST',
                body: formData,
                signal: controller.signal,
            });
        } catch (networkError) {
            throw new Error(`Network error: ${networkError.message}`);
        }

        try {
            responseBody = await response.json();
        } catch (parseError) {
            throw new Error('Failed to parse JSON response from server');
        }
    } finally {
        clearTimeout(abortTimer);
    }

    if (method.endsWith('_get') && requestDbKey !== getSpotfixDBKey()) {
        throw new Error('The session was changed during the request');
    }

    if (!responseBody || typeof responseBody !== 'object') {
        throw new Error('Invalid response format from server');
    }

    if (!responseBody.data) {
        throw new Error('Missing data field in server response');
    }

    if (!responseBody.data.operation_status) {
        throw new Error('Missing operation_status in response data');
    }

    if (responseBody.data.operation_status === 'FAILED') {
        const errorMessage = responseBody.data.operation_message || 'Operation failed without specific message';
        if (responseBody?.data?.operation_message === 'session_id Unknown') {
            clearLocalstorageOnLogout();
            checkLogInOutButtonsVisible();
        }
        if (responseBody.data.operation_message === "Access is denied"){
            return {operation_message: "Access is denied"}
        }
        throw new Error(errorMessage);
    }

    if (responseBody.data.operation_status === 'SUCCESS') {
        return responseBody.data;
    }

    throw new Error(`Unknown operation status: ${responseBody.data.operation_status}`);
};

const spotFixUserConfirmEmailDoboard = async (emailConfirmationToken) => {
    const data = {
        email_confirmation_token: encodeURIComponent(emailConfirmationToken),
    };
    const result = await spotfixApiCall(data, 'user_confirm_email');
    return {
        sessionId: result.session_id,
        userId: result.user_id,
        email: result.email,
        accounts: result.accounts,
        operationStatus: result.operation_status,
    };
};

const createTaskDoboard = async (sessionId, taskDetails) => {
    const accountId = taskDetails.accountId;
    const data = {
        session_id: sessionId,
        project_token: taskDetails.projectToken,
        project_id: taskDetails.projectId,
        user_id: spotfixStorage.getItem('spotfix_user_id'),
        name: taskDetails.taskTitle,
        comment: taskDetails.taskDescription,
        meta: taskDetails.taskMeta,
        task_type: taskDetails.task_type,
    };
    const result = await spotfixApiCall(data, 'task_add', accountId);
    return {
        taskId: result.task_id,
    };
};

const createTaskCommentDoboard = async (accountId, sessionId, taskId, comment, projectToken, status = 'ACTIVE') => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
        task_id: taskId,
        comment: comment,
        status: status,
    };
    const result = await spotfixApiCall(data, 'comment_add', accountId);
    return {
        commentId: result.comment_id,
    };
};

const attachmentAddDoboard = async (fileData) => {
    const accountId = fileData.params.accountId;
    const data = {
        session_id: fileData.sessionId,
        project_token: fileData.params.projectToken,
        account_id: fileData.params.accountId,
        comment_id: fileData.commentId,
        filename: fileData.fileName,
        file: fileData.fileBinary,
        attachment_order: fileData.attachmentOrder,
    };
    const result = await spotfixApiCall(data, 'attachment_add', accountId);
    //await getTasksCommentsDoboard(fileData.sessionId, params.accountId, params.projectToken, currentActiveTaskId);
    // @ToDo need to handle result?
};

const registerUserDoboard = async (projectToken, accountId, email, nickname) => {
    let data = {
        project_token: projectToken,
        account_id: accountId,
        confirmation_url: email,
        lead_source: 'spotfix_' + window.location.hostname,
        registration_version: 2,
    };
    if (email && nickname) {
        data.email = email;
        data.name = nickname;
    }

    if (spotfixStorage.getItem('bot_detector_event_token')) {
        try {
            const botDetectorData = JSON.parse(spotfixStorage.getItem('bot_detector_event_token'));
            if (botDetectorData?.value) {
                data.bot_detector_event_token = botDetectorData?.value;
            }
        } catch (error) {
            data.bot_detector_event_token = '';
        }
    }
    const result = await spotfixApiCall(data, 'user_registration');
    const nextAction = result.next_action;
    let accounts = result.accounts;
    if (!accounts && result.account_id) {
        accounts = [{account_id: result.account_id}];
    }
    return {
        sessionId: result.session_id,
        userId: result.user_id,
        email: result.email,
        accountExists: nextAction ? nextAction === 'sign_in' : result.user_email_confirmed === 1,
        nextAction: nextAction,
        emailVerificationStatus: result.email_verification_status,
        operationMessage: result.operation_message,
        operationStatus: result.operation_status,
        userEmailConfirmed: result.user_email_confirmed,
        accounts: accounts,
    };
};

const loginUserDoboard = async (email, password) => {
    const data = {
        email: email,
        password: password,
    };
    const result = await spotfixApiCall(data, 'user_authorize');
    return {
        sessionId: result.session_id,
        userId: result.user_id,
        email: result.email,
        accountExists: result.user_email_confirmed === 1,
        emailVerificationStatus: result.email_verification_status,
        operationMessage: result.operation_message,
        operationStatus: result.operation_status,
        userEmailConfirmed: result.user_email_confirmed,
        accounts: result.accounts,
    };
};

const forgotPasswordDoboard = async (email) => {
    const data = {
        email: email,
    };
    return await spotfixApiCall(data, 'user_password_reset');
};


const logoutUserDoboard = async (projectToken) => {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    const accountsString = spotfixStorage.getItem('spotfix_accounts');
    const accounts = accountsString !== 'undefined' ? JSON.parse(accountsString || '[]') : [];
    const accountId = accounts.length > 0 ? accounts[0].account_id : 1;

    if (sessionId && accountId) {
        const data = {
            session_id: sessionId,
        };

        const email = getSpotfixEmail() || '';

        if (email && email.includes('spotfix_')) {
            data.project_token = projectToken;
        }

        const result = await spotfixApiCall(data, 'user_unauthorize', accountId);

        if (result.operation_status === 'SUCCESS') {
            clearLocalstorageOnLogout();
            checkLogInOutButtonsVisible();
        }
    }
};

const getTasksDoboard = async (projectToken, sessionId, accountId, projectId, userId, taskId) => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
        project_id: projectId,
        status: 'ACTIVE,DONE',
    };
    if ( userId ) {
        data.user_id = userId;
    }
    if ( taskId ) {
        data.task_id = taskId;
    }
    const result = await spotfixApiCall(data, 'task_get', accountId);

    if(result.operation_message === 'Access is denied'){
        if (taskId) {
            await spotfixIndexedDB.put(SPOTFIX_TABLE_TASKS, {taskId: taskId, task_type: 'PRIVATE', taskMeta:"{}"});
        }
        return null;
    } else {
        const tasks = result.tasks.map((task) => ({
            taskId: task.task_id,
            taskTitle: task.name,
            userId: task.user_id,
            task_type: task.task_type,
            commentsCount: task.comments_count,
            taskLastUpdate: task.updated,
            taskCreated: task.created,
            taskCreatorTaskUser: task.creator_user_id,
            taskMeta: task.meta,
            taskStatus: task.status,
            viewers: task.comments_viewers,
            taskToken: task.token
        }));
        if(taskId){
            await spotfixIndexedDB.put(SPOTFIX_TABLE_TASKS, tasks);
        } else {
            await spotfixIndexedDB.clearPut(SPOTFIX_TABLE_TASKS, tasks);
        }
        storageSaveTasksCount(tasks);
        return tasks;
    }
};


const getTasksCommentsDoboard = async (sessionId, accountId, projectToken, currentActiveTaskId, status = 'ACTIVE') => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
        status: status,
    };

    if (currentActiveTaskId) data.task_id = currentActiveTaskId;

    const result = await spotfixApiCall(data, 'comment_get', accountId);
    const comments = result.comments.map((comment) => ({
        taskId: comment.task_id,
        commentId: comment.comment_id,
        userId: comment.user_id,
        commentBody: comment.comment,
        commentDate: comment.updated,
        status: comment.status,
        issueTitle: comment.task_name,
    }));
    await spotfixIndexedDB.clearPut(SPOTFIX_TABLE_COMMENTS, comments);
    return comments;
};
const getTasksAttachmenDoboard = async (sessionId, accountId, projectToken, currentActiveTaskId, status = 'ACTIVE') => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
        status: status,
        task_id: currentActiveTaskId
    }
    const result = await spotfixApiCall(data, 'attachment_get', accountId);

    const attachment = result.attachments.map((item, index) => ({
        attachmentId: item.attachment_id || `att_${item.task_id}_${index}_${Date.now()}`,
        taskId: item.task_id,
        commentId: item.comment_id,
        attachmentOrder: item.attachment_order,
        URL_thumbnail: item.URL_thumbnail,
        URL: item.URL,
        filename: item.filename,
    }));
    await spotfixIndexedDB.clearPut(SPOTFIX_TABLE_ATTACHMENT, attachment);
    return attachment;
};

const getUserDoboard = async (sessionId, projectToken, accountId, userId) => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
    };
    if (userId) data.user_id = userId;

    const result = await spotfixApiCall(data, 'user_get', accountId);
    if (data.user_id) {
        await spotfixIndexedDB.put(SPOTFIX_TABLE_USERS, result.users);
    } else {
        await spotfixIndexedDB.clearPut(SPOTFIX_TABLE_USERS, result.users);
    }
    return result.users;

    // @ToDo Need to handle these two different answers?
    /* // Format 1: users inside data
    if (responseBody.data && responseBody.data.operation_status) {
        if (responseBody.data.operation_status === 'FAILED') {
            throw new Error(responseBody.data.operation_message);
        }
        if (responseBody.data.operation_status === 'SUCCESS') {
            if (Array.isArray(responseBody.data.users)) {
                return responseBody.data.users;
            }
            return [];
        }
    }
    // Format 2: users at the top level
    if (responseBody.operation_status) {
        if (responseBody.operation_status === 'FAILED') {
            throw new Error(responseBody.operation_message);
        }
        if (responseBody.operation_status === 'SUCCESS') {
            if (Array.isArray(responseBody.users)) {
                return responseBody.users;
            }
            return [];
        }
    }*/
};

const userUpdateDoboard = async (projectToken, accountId, sessionId, userId, timezone) => {
    const data = {
        session_id: sessionId,
        project_token: projectToken,
        user_id: userId,
        timestamp: timezone,
    };
    await spotfixApiCall(data, 'user_update', accountId);
    return {
        success: true,
    };
};

const getProjectDoboard = async (projectToken, accountId) => {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    const data = {
        project_token: projectToken,
        with_account_status: 1,
    };
    if (sessionId) {
        data.session_id = sessionId;
    }
    return await spotfixApiCall(data, 'project_get', accountId);
};

const getReleaseVersion = async () => {
    try {
        const res = await fetch('https://api.github.com/repos/CleanTalk/SpotFix/tags');
        let data = await res.json();

        if (data.length > 0 && data[0].name) {
            storageSaveSpotfixVersion(data[0].name);
            return data[0].name;
        } else {
            const res = await fetch('https://api.github.com/repos/CleanTalk/SpotFix/releases');
            data = await res.json();
            if (data.length > 0 && data[0].tag_name) {
                storageSaveSpotfixVersion(data[0].tag_name);
                return data[0].tag_name;
            }
        }
        return null;
    } catch (err) {
        return null;
    }
};

const getNotificationsDoboard = async (projectToken, sessionId, accountId) => {
    if (sessionId) {
        const data = {
            session_id: sessionId,
            project_token: projectToken,
            status: 'DELIVERED',
        };

        const result = await spotfixApiCall(data, 'notification_get', accountId);
        return result.notifications;
    }
};

const updateNotificationsDoboard = async (taskId, projectToken, accountId) => {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    if (sessionId) {
        const data = {
            session_id: sessionId,
            project_token: projectToken,
            task_id: taskId,
            status: 'READ',
        };

        await spotfixApiCall(data, 'notification_update', accountId);
    }
};

const updateViewersDoboard = async (usersIds, taskId, projectToken, accountId) => {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    if (sessionId) {
        const data = {
            session_id: sessionId,
            project_token: projectToken,
            task_id: taskId,
            viewers_ids: usersIds,
        };

        await spotfixApiCall(data, 'viewers_update', accountId);
    }
};

let socket = null;
let heartbeatInterval = null;
let messageCallback = null;
let lastEventId = null;
let pendingUpdate = false;
let reconnectTimer = null;
let isIntentionalClose = false;

const WS_URL = 'wss://ws.doboard.com';
const WS_STATE_OPEN = 1;

const getSessionId = () => spotfixStorage.getItem('spotfix_session_id');

const buildMessage = (action) => ({
    channel: `account:${spotfixStorage.getItem('spotfix_company_id')}`,
    action,
    account_id: spotfixStorage.getItem('spotfix_company_id'),
    session_id: getSessionId(),
    project_token: spotfixStorage.getItem('spotfix_project_token'),
});

const handleIncomingData = async (data) => {
    switch (data.object) {
    case 'users':
        await spotfixIndexedDB.put(SPOTFIX_TABLE_USERS, data.data);
        break;

    case 'tasks':
        if (data.data.status === 'REMOVED') {
            await spotfixIndexedDB.delete(SPOTFIX_TABLE_TASKS, data.data.task_id);
            const comments = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_COMMENTS);
            const filteredComments = comments.filter((comment) => +comment.taskId !== +data.data.task_id);
            await spotfixIndexedDB.clearPut(SPOTFIX_TABLE_COMMENTS, filteredComments);
            break;
        }

        await spotfixIndexedDB.put(SPOTFIX_TABLE_TASKS, {
            taskId: data.data.task_id,
            taskTitle: data.data.name,
            userId: data.data.user_id,
            taskLastUpdate: data.data.updated,
            taskCreated: data.data.created,
            taskCreatorTaskUser: data.data.creator_user_id,
            taskMeta: data.data.meta,
            taskStatus: data.data.status,
            viewers: data.data.comments_viewers,
            task_type: data.data.task_type,
            commentsCount: data.data.comments_count,
            taskToken: data.data.token,
        });
        break;

    case 'comments':
        if (data.data.status === 'REMOVED') {
            await spotfixIndexedDB.delete(SPOTFIX_TABLE_COMMENTS, data.data.comment_id);
            break;
        }
        await spotfixIndexedDB.put(SPOTFIX_TABLE_COMMENTS, {
            taskId: data.data.task_id,
            commentId: data.data.comment_id,
            userId: data.data.user_id,
            commentBody: data.data.comment,
            commentDate: data.data.updated,
            status: data.data.status,
            issueTitle: data.data.task_name,
        });
        break;

    case 'attachments':
        if (data.data.status === 'REMOVED') {
            await spotfixIndexedDB.delete(SPOTFIX_TABLE_ATTACHMENT, data.data.attachment_id);
            break;
        }
        await spotfixIndexedDB.put(SPOTFIX_TABLE_ATTACHMENT, {
            attachmentId: data.data.attachment_id,
            taskId: data.data.task_id,
            commentId: data.data.comment_id,
            userId: data.data.user_id,
            filename: data.data.filename,
            URL: data.data.URL,
            URL_thumbnail: data.data.URL_thumbnail,
            mimeType: data.data.mime_content_type,
            fileSize: data.data.file_size,
            attachmentOrder: data.data.attachment_order,
            created: data.data.created,
            updated: data.data.updated,
        });
        break;

    default:
        break;
    }
};


const wsSpotfix = {
    connect() {
        if (reconnectTimer) {
            clearTimeout(reconnectTimer);
            reconnectTimer = null;
        }

        if ((socket && socket.readyState === WS_STATE_OPEN) || !getSessionId()) {
            return;
        }

        isIntentionalClose = false;
        try {
            socket = new WebSocket(WS_URL);
        } catch (error) {
            console.error('WS connect error:', error);
            return;
        }

        socket.onopen = () => {
            heartbeatInterval = setInterval(() => {
                if (socket?.readyState === WS_STATE_OPEN) {
                    socket.send('heartbeat');
                }
            }, 50 * 1000);
            wsSpotfix.send(buildMessage('SUBSCRIBE'));
        };

        socket.onmessage = async (event) => {
            if (event.data === 'heartbeat') return;

            let data;
            try {
                data = JSON.parse(event.data);
            } catch {
                console.warn('WS non-JSON message:', event.data);
                return;
            }

            if (!['users', 'tasks', 'comments', 'attachments'].includes(data.object)) return;

            const eventId = data.id ? `${data.object}-${data.id}` : JSON.stringify(data);

            if (eventId === lastEventId) return;
            lastEventId = eventId;

            await handleIncomingData(data);
            if (!pendingUpdate) {
                pendingUpdate = true;
                setTimeout(() => {
                    pendingUpdate = false;
                    if (messageCallback) messageCallback();
                }, 3000);
            }
        };

        socket.onclose = () => {
            socket = null;
            if (heartbeatInterval) {
                clearInterval(heartbeatInterval);
                heartbeatInterval = null;
            }

            if (!isIntentionalClose) {
                reconnectTimer = setTimeout(() => {
                    wsSpotfix.connect();
                }, 2000);
            }
        };

        socket.onerror = (e) => {
            console.error('WS error:', e);
        };
    },

    send(data) {
        if (socket?.readyState === WS_STATE_OPEN) {
            socket.send(JSON.stringify(data));
        }
    },

    isActive() {
        return socket !== null && socket.readyState === WS_STATE_OPEN;
    },

    close() {
        isIntentionalClose = true;
        if (reconnectTimer) {
            clearTimeout(reconnectTimer);
            reconnectTimer = null;
        }
        socket?.close();
    },

    subscribe() {
        if (socket?.readyState === WS_STATE_OPEN) {
            wsSpotfix.send(buildMessage('SUBSCRIBE'));
        }
    },

    unsubscribe() {
        if (socket?.readyState === WS_STATE_OPEN) {
            wsSpotfix.send(buildMessage('UNSUBSCRIBE'));
        }
    },

    onMessage(cb) {
        messageCallback = cb;
    },
};

const SPOTFIX_VERSION = "1.1.13";
const SPOTFIX_MIN_DESCRIPTION_LENGTH = 10;
const SPOTFIX_WRAP_TASKS_TIMEOUT = 3000;

const SPOTFIX_TECH_MAX_ITEMS = 20;
const SPOTFIX_TECH_MAX_MESSAGE_LENGTH = 200;
// Longer messages are cut before sanitizing, so the regular expressions stay fast on huge strings.
const SPOTFIX_TECH_MAX_MESSAGE_INPUT = 1000;
const SPOTFIX_TECH_IP_TIMEOUT = 3000;
const SPOTFIX_TECH_IP_URL = 'https://api.ipify.org?format=json';

// The widget itself, analytics and ads. A host matches itself and its subdomains.
const SPOTFIX_TECH_IGNORED_HOSTS = [
    'doboard.com', 'ipify.org', 'fonts.googleapis.com', 'fonts.gstatic.com',
    'google-analytics.com', 'analytics.google.com', 'googletagmanager.com', 'googleadservices.com',
    'doubleclick.net', 'googlesyndication.com', 'facebook.net', 'hotjar.com', 'clarity.ms',
    'segment.io', 'segment.com', 'mixpanel.com', 'amplitude.com', 'tiktok.com', 'snapchat.com',
    'ads.linkedin.com', 'bing.com', 'criteo.com', 'criteo.net', 'taboola.com', 'outbrain.com',
    'adnxs.com', 'amazon-adsystem.com', 'pinterest.com',
];
// Hosts on any top-level domain (adservice.google.com, mc.yandex.ru, ...).
const SPOTFIX_TECH_IGNORED_HOST_PREFIXES = ['adservice.google.', 'mc.yandex.', 'an.yandex.'];
// Only these paths are ignored on these hosts.
const SPOTFIX_TECH_IGNORED_PATHS = [
    ['google.com', '/ads'], ['facebook.com', '/tr'], ['yandex.ru', '/metrika'],
    ['linkedin.com', '/px'], ['twitter.com', '/i/adsct'],
];
// How long a finished screenshot range is kept: Resource Timing entries are delivered asynchronously.
const SPOTFIX_TECH_OWN_ACTIVITY_GRACE = 10000;
const SPOTFIX_TECH_SAME_FAILURE_DELAY = 1000;
const SPOTFIX_TECH_SAME_FAILURE_WINDOW = 5000;
const SPOTFIX_TECH_MAX_PENDING_REQUESTS = 200;

const spotfixTechErrors = {
    js: new Map(),
    resources: new Map(),
    requests: new Map(),
    http: new Map(),
};

const spotfixTechOwnActivity = [];

function spotfixTechGetLoadedUrls() {
    try {
        return new Set(performance.getEntriesByType('resource').map((entry) => entry.name));
    } catch (e) {
        return new Set();
    }
}

/**
 * Runs widget work that re-requests page resources (screenshot rendering) and must settle
 * only when that work has really finished, not when the UI gave up waiting for it.
 * Only requests to URLs the page had already loaded before the work started are attributed to it,
 * so new host-page failures that happen at the same time are still reported.
 */
async function spotfixTechRunIgnored(callback) {
    const range = {start: performance.now(), end: Infinity, urls: spotfixTechGetLoadedUrls()};
    spotfixTechOwnActivity.push(range);
    try {
        return await callback();
    } finally {
        range.end = performance.now();
        setTimeout(() => {
            const index = spotfixTechOwnActivity.indexOf(range);
            if (index !== -1) spotfixTechOwnActivity.splice(index, 1);
        }, SPOTFIX_TECH_OWN_ACTIVITY_GRACE);
    }
}

function spotfixTechIsOwnActivity(time, url) {
    return spotfixTechOwnActivity.some((range) => time >= range.start && time <= range.end && range.urls.has(url));
}

const SPOTFIX_TECH_URL_REGEXP = /\b(?:https?|wss?|ftp|file):\/\/[^\s'"<>()]+/gi;

function spotfixTechSanitizeMessagePart(text) {
    return text
        // Relative paths keep the path only, without query string and fragment.
        .replace(/(\/[^\s?#'"<>()]*)[?#][^\s'"<>()]*/g, '$1')
        .replace(/\beyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]*)?/g, '[token]')
        .replace(/[\w.+-]+(?:@|%40)[\w-]+(\.[\w-]+)+/gi, '[email]')
        .replace(/\b(?=[A-Za-z0-9_-]{20,}\b)(?=[A-Za-z_-]*\d)[A-Za-z0-9_-]+\b/g, '[token]')
        .replace(/\d+(\.\d+)?/g, '#');
}

function spotfixTechSanitizeMessage(message) {
    let source = String(message || '');
    let truncated = false;
    if (source.length > SPOTFIX_TECH_MAX_MESSAGE_INPUT) {
        // Cut at a whitespace so that no credential is split into a short, unrecognizable piece.
        const cut = source.slice(0, SPOTFIX_TECH_MAX_MESSAGE_INPUT).search(/\s\S*$/);
        if (cut <= 0) return '(message is too long to include)';
        source = source.slice(0, cut);
        truncated = true;
    }
    let text = '';
    let lastIndex = 0;
    // URLs are sanitized like recorded resource URLs (no query string and fragment, ids masked).
    source.replace(SPOTFIX_TECH_URL_REGEXP, (match, offset) => {
        const url = match.replace(/[.,;:!]+$/, '');
        text += spotfixTechSanitizeMessagePart(source.slice(lastIndex, offset));
        text += spotfixTechSanitizeUrl(url) || '[url]';
        lastIndex = offset + url.length;
        return match;
    });
    text += spotfixTechSanitizeMessagePart(source.slice(lastIndex));
    text = text.replace(/\s+/g, ' ').trim();
    if (truncated) text += '…';
    if (text.length > SPOTFIX_TECH_MAX_MESSAGE_LENGTH) {
        text = text.slice(0, SPOTFIX_TECH_MAX_MESSAGE_LENGTH - 1) + '…';
    }
    return text;
}

function spotfixTechBaseUrl() {
    return document.baseURI || window.location.href;
}

function spotfixTechSanitizeUrl(url, withHost = true) {
    let parsed;
    try {
        parsed = new URL(url, spotfixTechBaseUrl());
    } catch (e) {
        return '';
    }
    const path = parsed.pathname.split('/').map((segment) => {
        let decoded = segment;
        try {
            decoded = decodeURIComponent(segment);
        } catch (e) {}
        if (/^\d+$/.test(decoded) ||
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(decoded) ||
            /^[0-9a-f]{16,}$/i.test(decoded) ||
            (/^[A-Za-z0-9_-]{20,}$/.test(decoded) && /\d/.test(decoded)) ||
            /^eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]+/.test(decoded) ||
            /^[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}$/.test(decoded) ||
            decoded.includes('@') || /%40/i.test(segment)) {
            return ':id';
        }
        return segment;
    }).join('/');
    return withHost ? parsed.host + path : path;
}

function spotfixTechFileName(url) {
    const path = spotfixTechSanitizeUrl(url, false);
    if (path && path === spotfixTechSanitizeUrl(window.location.href, false)) {
        return 'inline script';
    }
    return path.split('/').filter(Boolean).pop() || 'inline script';
}

function spotfixTechIsIgnoredUrl(url) {
    let parsed;
    try {
        parsed = new URL(String(url || ''), spotfixTechBaseUrl());
    } catch (e) {
        return true;
    }
    if (!/^(https?|wss?):$/.test(parsed.protocol)) return true;
    const hostname = parsed.hostname.toLowerCase();
    const isHost = (host) => hostname === host || hostname.endsWith('.' + host);
    const isPath = (path) => parsed.pathname === path || parsed.pathname.startsWith(path + '/');
    return SPOTFIX_TECH_IGNORED_HOSTS.some(isHost) ||
        SPOTFIX_TECH_IGNORED_HOST_PREFIXES.some((prefix) => hostname.startsWith(prefix) ||
            hostname.includes('.' + prefix)) ||
        SPOTFIX_TECH_IGNORED_PATHS.some(([host, path]) => isHost(host) && isPath(path));
}

function spotfixTechRemember(map, key, item, time = Date.now()) {
    const existing = map.get(key);
    if (existing) {
        existing.count++;
        existing.time = Math.max(existing.time, time);
        if (item.duration) existing.duration = item.duration;
        return;
    }
    if (map.size >= SPOTFIX_TECH_MAX_ITEMS) return;
    map.set(key, {...item, count: 1, time});
}

function spotfixTechRecordJsError(type, message, source, line) {
    const cleanMessage = spotfixTechSanitizeMessage(message);
    const file = source ? spotfixTechFileName(source) : '';
    const key = [type, cleanMessage, file, line].join('|');
    spotfixTechRemember(spotfixTechErrors.js, key, {type, message: cleanMessage, file, line});
}

function spotfixTechInstallListeners() {
    if (window.spotfixTechListenersInstalled) return;
    window.spotfixTechListenersInstalled = true;

    window.addEventListener('error', (event) => {
        try {
            const target = event.target;
            if (target && target !== window && target.nodeType === 1) {
                const rawUrl = target.getAttribute('src') || target.getAttribute('href');
                if (!rawUrl || !target.isConnected ||
                    (target.closest && target.closest('[class*="doboard_task_widget"], [id^="spotfix"]'))) {
                    return;
                }
                const url = target.currentSrc || target.src || target.href;
                if (spotfixTechIsIgnoredUrl(url)) return;
                const cleanUrl = spotfixTechSanitizeUrl(url);
                const failedAt = Date.now();
                // The same failure may arrive as an HTTP error from Resource Timing a moment later;
                // it is recorded only once, with the HTTP status.
                setTimeout(() => {
                    const hasHttpError = [...spotfixTechErrors.http.values()].some((item) =>
                        item.url === cleanUrl && Math.abs(item.time - failedAt) <= SPOTFIX_TECH_SAME_FAILURE_WINDOW);
                    if (hasHttpError) return;
                    spotfixTechRemember(spotfixTechErrors.resources, 'GET ' + cleanUrl, {
                        method: 'GET', url: cleanUrl, status: 'failed to load',
                    }, failedAt);
                }, SPOTFIX_TECH_SAME_FAILURE_DELAY);
                return;
            }
            const error = event.error;
            spotfixTechRecordJsError(
                (error && error.name) || 'Error',
                (error && error.message) || event.message,
                event.filename,
                event.lineno,
            );
        } catch (e) {}
    }, true);

    window.addEventListener('unhandledrejection', (event) => {
        try {
            const reason = event.reason;
            const isError = reason instanceof Error;
            spotfixTechRecordJsError(
                isError ? reason.name : 'UnhandledRejection',
                isError ? reason.message : (typeof reason === 'string' ? reason : 'Promise rejected'),
                '',
                '',
            );
        } catch (e) {}
    });

    spotfixTechWrapFetch();
    spotfixTechWrapXhr();
    spotfixTechObserveResources();
}

// Requests seen by the fetch/XHR wrappers, by URL: their Resource Timing entries are skipped,
// because the wrappers record their errors. Requests made through a fetch reference saved before
// SpotFix loaded are not here, so their HTTP errors still come from Resource Timing.
const spotfixTechPendingRequests = new Map();

function spotfixTechNormalizeUrl(url) {
    try {
        const parsed = new URL(String(url || ''), spotfixTechBaseUrl());
        parsed.hash = '';
        return parsed.href;
    } catch (e) {
        return String(url || '');
    }
}

function spotfixTechAddPendingRequest(url) {
    const key = spotfixTechNormalizeUrl(url);
    spotfixTechPendingRequests.set(key, (spotfixTechPendingRequests.get(key) || 0) + 1);
    if (spotfixTechPendingRequests.size > SPOTFIX_TECH_MAX_PENDING_REQUESTS) {
        spotfixTechPendingRequests.delete(spotfixTechPendingRequests.keys().next().value);
    }
}

function spotfixTechTakePendingRequest(url) {
    const key = spotfixTechNormalizeUrl(url);
    const count = spotfixTechPendingRequests.get(key);
    if (!count) return false;
    if (count > 1) {
        spotfixTechPendingRequests.set(key, count - 1);
    } else {
        spotfixTechPendingRequests.delete(key);
    }
    return true;
}

/**
 * Records a failed fetch/XHR request.
 * @param {string} method
 * @param {string} rawUrl
 * @param {number|string} status HTTP status, or a description when there was no response
 * @param {number} startTime performance.now() when the request was sent
 */
function spotfixTechRecordRequestFailure(method, rawUrl, status, startTime) {
    try {
        let url = String(rawUrl || '');
        try {
            url = new URL(url, spotfixTechBaseUrl()).href;
        } catch (e) {}
        if (spotfixTechIsIgnoredUrl(url) || spotfixTechIsOwnActivity(startTime, url)) {
            return;
        }
        const cleanMethod = String(method || 'GET').toUpperCase();
        const cleanUrl = spotfixTechSanitizeUrl(url);
        const map = typeof status === 'number' ? spotfixTechErrors.http : spotfixTechErrors.requests;
        spotfixTechRemember(map, cleanMethod + ' ' + cleanUrl + ' ' + status, {
            method: cleanMethod, url: cleanUrl, status, duration: Math.round(performance.now() - startTime),
        });
    } catch (e) {}
}

// HTTP errors of fetch/XHR and requests that fail without a response (network/CORS errors, timeouts)
// are recorded here when they happen. Aborted requests are not errors.
function spotfixTechWrapFetch() {
    if (typeof window.fetch !== 'function') return;
    const originalFetch = window.fetch;
    window.fetch = function(input, init) {
        let method = 'GET';
        let url = '';
        const startTime = performance.now();
        try {
            const isRequest = typeof Request !== 'undefined' && input instanceof Request;
            url = isRequest ? input.url : String(input);
            method = (init && init.method) || (isRequest ? input.method : 'GET');
            spotfixTechAddPendingRequest(url);
        } catch (e) {}
        // The response and the error are passed through untouched, so the page gets exactly the same result.
        return originalFetch.apply(this, arguments).then((response) => {
            if (response && response.status >= 400) {
                spotfixTechRecordRequestFailure(method, url, response.status, startTime);
            }
            return response;
        }, (error) => {
            if (!error || error.name !== 'AbortError') {
                spotfixTechRecordRequestFailure(method, url, 'network error (no response)', startTime);
            }
            throw error;
        });
    };
}

function spotfixTechWrapXhr() {
    if (typeof XMLHttpRequest === 'undefined') return;
    const proto = XMLHttpRequest.prototype;
    const originalOpen = proto.open;
    const originalSend = proto.send;
    proto.open = function(method, url) {
        try {
            this.spotfixTechRequest = {method, url: String(url)};
        } catch (e) {}
        return originalOpen.apply(this, arguments);
    };
    proto.send = function() {
        try {
            const xhr = this;
            if (xhr.spotfixTechRequest) {
                xhr.spotfixTechRequest.startTime = performance.now();
                spotfixTechAddPendingRequest(xhr.spotfixTechRequest.url);
            }
            if (!xhr.spotfixTechListening) {
                xhr.spotfixTechListening = true;
                const report = (status) => {
                    const request = xhr.spotfixTechRequest;
                    if (request) {
                        spotfixTechRecordRequestFailure(request.method, request.url, status, request.startTime);
                    }
                };
                xhr.addEventListener('load', () => {
                    if (xhr.status >= 400) report(xhr.status);
                });
                xhr.addEventListener('error', () => report('network error (no response)'));
                xhr.addEventListener('timeout', () => report('timeout'));
            }
        } catch (e) {}
        return originalSend.apply(this, arguments);
    };
}

// HTTP errors of other resources (images, scripts, styles, beacons) and of fetch/XHR requests
// that did not go through the wrappers. Entries are recorded as they arrive (including the ones
// already buffered), so a full Resource Timing buffer later does not hide new errors.
function spotfixTechObserveResources() {
    if (typeof PerformanceObserver === 'undefined') return;
    const isWrapped = (entry) => ['fetch', 'xmlhttprequest'].includes(entry.initiatorType) &&
        spotfixTechTakePendingRequest(entry.name);
    try {
        new PerformanceObserver((list) => {
            list.getEntries().forEach((entry) => {
                try {
                    const status = entry.responseStatus;
                    if (isWrapped(entry) || !status || status < 400 || spotfixTechIsIgnoredUrl(entry.name) ||
                        spotfixTechIsOwnActivity(entry.startTime, entry.name)) {
                        return;
                    }
                    const url = spotfixTechSanitizeUrl(entry.name);
                    const method = ['fetch', 'xmlhttprequest', 'beacon'].includes(entry.initiatorType) ? '' : 'GET';
                    spotfixTechRemember(spotfixTechErrors.http, method + ' ' + url + ' ' + status, {
                        method, url, status, duration: Math.round(entry.duration),
                    }, performance.timeOrigin + entry.responseEnd);
                } catch (e) {}
            });
        }).observe({type: 'resource', buffered: true});
    } catch (e) {}
}

spotfixTechInstallListeners();

async function spotfixTechGetClientHints() {
    try {
        if (!navigator.userAgentData || !navigator.userAgentData.getHighEntropyValues) return null;
        return await navigator.userAgentData.getHighEntropyValues(['fullVersionList', 'platformVersion']);
    } catch (e) {
        return null;
    }
}

function spotfixTechGetBrowser(ua, hints) {
    const rules = [
        ['Edge', /Edg(?:e|A|iOS)?\/([\d.]+)/],
        ['Opera', /(?:OPR|Opera)\/([\d.]+)/],
        ['Samsung Internet', /SamsungBrowser\/([\d.]+)/],
        ['Yandex Browser', /YaBrowser\/([\d.]+)/],
        ['Firefox', /(?:Firefox|FxiOS)\/([\d.]+)/],
        ['Chrome', /(?:Chrome|CriOS)\/([\d.]+)/],
        ['Safari', /Version\/([\d.]+).*Safari/],
    ];
    let name = '';
    let version = '';
    for (const [ruleName, regexp] of rules) {
        const match = ua.match(regexp);
        if (match) {
            name = ruleName;
            version = match[1];
            break;
        }
    }

    const brands = hints && Array.isArray(hints.fullVersionList) ? hints.fullVersionList : [];
    const hintNames = {
        'Google Chrome': 'Chrome',
        'Microsoft Edge': 'Edge',
        'Opera': 'Opera',
        'YaBrowser': 'Yandex Browser',
        'Yandex': 'Yandex Browser',
        'Samsung Internet': 'Samsung Internet',
        'Brave': 'Brave',
        'Vivaldi': 'Vivaldi',
    };
    const brand = brands.find((item) => hintNames[item.brand] === name) ||
        brands.find((item) => hintNames[item.brand]) ||
        brands.find((item) => item.brand === 'Chromium');
    if (brand && brand.version) {
        name = hintNames[brand.brand] || brand.brand;
        version = brand.version;
    }
    return name && version ? name + ' ' + version : name;
}

function spotfixTechGetOs(ua, hints) {
    const platformVersion = hints && hints.platformVersion ? String(hints.platformVersion) : '';
    const major = parseInt(platformVersion, 10);
    let match;
    if ((match = ua.match(/(?:iPhone|iPad|iPod).*? OS ([\d_]+)/))) return 'iOS ' + match[1].replace(/_/g, '.');
    if (/Android/.test(ua)) {
        if (platformVersion) return 'Android ' + platformVersion;
        match = ua.match(/Android ([\d.]+)/);
        return match ? 'Android ' + match[1] : 'Android';
    }
    if (/Windows NT 10/.test(ua)) {
        if (major >= 13) return 'Windows 11';
        if (major > 0) return 'Windows 10';
        return 'Windows 10 or 11 (this browser does not report which)';
    }
    if ((match = ua.match(/Windows NT ([\d.]+)/))) {
        const versions = {'6.3': '8.1', '6.2': '8', '6.1': '7'};
        return 'Windows ' + (versions[match[1]] || 'NT ' + match[1]);
    }
    if (/Mac OS X/.test(ua)) {
        if (navigator.maxTouchPoints > 1) return 'iPadOS';
        if (platformVersion) return 'macOS ' + platformVersion;
        return 'macOS (this browser does not report the version)';
    }
    if (/CrOS/.test(ua)) return 'ChromeOS';
    if (/Linux/.test(ua)) return 'Linux';
    return '';
}

function spotfixTechGetZoom(device) {
    if (device !== 'desktop' || !navigator.userAgentData) return 0;
    const dpr = window.devicePixelRatio || 1;
    const osScales = [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 3, 3.5];
    const zoomLevels = [25, 33, 50, 67, 75, 80, 90, 100, 110, 125, 150, 175, 200, 250, 300, 400, 500];
    const monitors = [
        [1024, 768], [1280, 720], [1280, 800], [1280, 1024], [1360, 768], [1366, 768], [1440, 900],
        [1536, 864], [1600, 900], [1600, 1200], [1680, 1050], [1920, 1080], [1920, 1200], [2048, 1152],
        [2160, 1440], [2256, 1504], [2560, 1080], [2560, 1440], [2560, 1600], [2736, 1824], [2880, 1800],
        [2880, 1920], [3000, 2000], [3024, 1964], [3072, 1920], [3200, 1800], [3200, 2000], [3440, 1440],
        [3456, 2234], [3840, 1600], [3840, 2160], [3840, 2400], [5120, 1440], [5120, 2160], [5120, 2880],
        [6016, 3384], [7680, 4320],
    ];
    const isMonitor = (width, height) => monitors.some(([w, h]) =>
        (Math.abs(w - width) <= 2 && Math.abs(h - height) <= 2) ||
        (Math.abs(h - width) <= 2 && Math.abs(w - height) <= 2));
    const found = [];
    osScales.forEach((osScale) => {
        if (!isMonitor(screen.width * osScale, screen.height * osScale)) return;
        const zoom = dpr / osScale * 100;
        const level = zoomLevels.find((item) => Math.abs(item - zoom) <= 1);
        if (level && !found.includes(level)) found.push(level);
    });
    // Several candidates mean browser zoom cannot be told apart from OS scaling, so it is not reported.
    return found.length === 1 ? found[0] : 0;
}

function spotfixTechGetDeviceType(ua) {
    if (/iPad|Tablet/i.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) ||
        (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) {
        return 'tablet';
    }
    if (/Mobi|iPhone|iPod|Android/i.test(ua)) return 'phone';
    return 'desktop';
}

function spotfixTechGetCms() {
    const generator = document.querySelector('meta[name="generator" i]')?.content;
    if (generator) return generator.trim().slice(0, 60);
    if (window.wp || document.querySelector('link[href*="/wp-content/"], script[src*="/wp-includes/"]')) {
        return 'WordPress';
    }
    if (window.Shopify) return 'Shopify';
    if (window.Drupal) return 'Drupal';
    if (window.Joomla) return 'Joomla';
    if (window.BX) return '1C-Bitrix';
    if (window.Wix || document.querySelector('meta[name="wix-dynamic-custom-elements"]')) return 'Wix';
    if (window.Squarespace) return 'Squarespace';
    if (window.Webflow) return 'Webflow';
    if (window.Tilda || document.querySelector('script[src*="tildacdn"]')) return 'Tilda';
    return '';
}

async function spotfixTechGetEnvironment() {
    const ua = navigator.userAgent || '';
    const hints = await spotfixTechGetClientHints();
    const device = spotfixTechGetDeviceType(ua);
    const dpr = Math.round((window.devicePixelRatio || 1) * 1000) / 1000;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const scroll = scrollable > 0 ? Math.min(100, Math.round(window.scrollY / scrollable * 100)) : 0;
    let timeZone = '';
    try {
        timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch (e) {}
    let orientation = '';
    if (screen.orientation && screen.orientation.type) {
        orientation = screen.orientation.type.startsWith('portrait') ? 'portrait' : 'landscape';
    } else {
        orientation = window.innerHeight >= window.innerWidth ? 'portrait' : 'landscape';
    }
    const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    return {
        browser: spotfixTechGetBrowser(ua, hints),
        os: spotfixTechGetOs(ua, hints),
        device: device,
        viewport: window.innerWidth + '×' + window.innerHeight,
        screen: screen.width + '×' + screen.height,
        dpr: dpr,
        zoom: spotfixTechGetZoom(device),
        orientation: orientation,
        theme: dark ? 'dark' : 'light',
        language: navigator.language || '',
        timeZone: timeZone,
        page: window.location.host + window.location.pathname,
        scroll: scroll,
        cms: spotfixTechGetCms(),
        widgetVersion: spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION,
    };
}

async function spotfixTechGetIp() {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), SPOTFIX_TECH_IP_TIMEOUT) : null;
    try {
        const response = await fetch(SPOTFIX_TECH_IP_URL, {
            signal: controller ? controller.signal : undefined,
            credentials: 'omit',
            cache: 'no-store',
        });
        if (!response.ok) return '';
        const data = await response.json();
        const ip = String(data && data.ip || '');
        return /^[0-9a-fA-F.:]{3,45}$/.test(ip) ? ip : '';
    } catch (e) {
        return '';
    } finally {
        if (timer) clearTimeout(timer);
    }
}

async function spotfixCollectTechData(options) {
    if (!options || (!options.device && !options.jsErrors && !options.networkErrors)) return null;
    const now = Date.now();
    const data = {collectedAt: now};
    if (options.device) {
        const [environment, ip] = await Promise.all([spotfixTechGetEnvironment(), spotfixTechGetIp()]);
        data.environment = environment;
        data.environment.ip = ip;
    }
    if (options.jsErrors) {
        data.jsErrors = [...spotfixTechErrors.js.values()].map((item) => ({...item}));
    }
    if (options.networkErrors) {
        const httpErrors = [...spotfixTechErrors.http.values()].map((item) => ({...item}));
        const failedResources = [...spotfixTechErrors.resources.values()].map((item) => ({...item}));
        const failedRequests = [...spotfixTechErrors.requests.values()].map((item) => ({...item}));
        data.networkErrors = [...httpErrors, ...failedRequests, ...failedResources]
            .sort((a, b) => b.time - a.time)
            .slice(0, SPOTFIX_TECH_MAX_ITEMS);
    }
    return data;
}

function spotfixTechEscape(value) {
    return String(value === undefined || value === null ? '' : value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function spotfixTechAgo(time, now) {
    const seconds = Math.max(0, Math.round((now - time) / 1000));
    if (seconds < 60) return seconds + ' s before sending';
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return minutes + ' min before sending';
    return Math.round(minutes / 60) + ' h before sending';
}

const SPOTFIX_TECH_TITLE_STYLE = 'font-weight: 600;';
const SPOTFIX_TECH_MONO_STYLE = 'font-family: Consolas, Menlo, Monaco, \'Courier New\', monospace; font-size: 13px;';

function spotfixFormatTechData(data) {
    if (!data) return '';
    const now = data.collectedAt || Date.now();
    const esc = spotfixTechEscape;
    const title = (text) => `<span style="${SPOTFIX_TECH_TITLE_STYLE}">${esc(text)}</span>`;
    const section = (heading, lines) => `<span style="${SPOTFIX_TECH_MONO_STYLE}">` +
        `<span style="${SPOTFIX_TECH_TITLE_STYLE}">${esc(heading)}</span><br>${lines.map(esc).join('<br>')}</span>`;
    const sections = [];

    if (data.environment) {
        const env = data.environment;
        const fields = [
            ['Browser', env.browser],
            ['OS', env.os],
            ['Device', env.device],
            ['Window', env.viewport],
            ['Screen', env.screen],
            ['Pixel ratio', env.dpr],
            ['Zoom', env.zoom ? env.zoom + '%' : ''],
            ['Orientation', env.orientation],
            ['Theme', env.theme],
            ['Browser language', env.language],
            ['Time zone', env.timeZone],
            ['Page', env.page],
            ['Scroll', env.scroll + '%'],
            ['CMS', env.cms],
            ['Widget version', env.widgetVersion],
            ['IP', env.ip],
        ];
        const lines = fields.filter(([, value]) => value !== '' && value !== undefined && value !== null)
            .map(([label, value]) => `${label}: ${value}`);
        sections.push(section('Device and environment', lines));
    }

    if (data.jsErrors) {
        const lines = [];
        data.jsErrors.forEach((item, index) => {
            if (index) lines.push('');
            lines.push(`Type: ${item.type}`);
            lines.push(`Message: ${item.message || '(empty)'}`);
            if (item.file) lines.push(`File: ${item.file}${item.line ? ':' + item.line : ''}`);
            lines.push(`Count: ${item.count}`);
            lines.push(`Last seen: ${spotfixTechAgo(item.time, now)}`);
        });
        if (!lines.length) lines.push('None captured on this page');
        sections.push(section('JS errors', lines));
    }

    if (data.networkErrors) {
        const lines = [];
        data.networkErrors.forEach((item, index) => {
            if (index) lines.push('');
            lines.push(`Request: ${item.method ? item.method + ' ' : ''}${item.url}`);
            lines.push(`Status: ${item.status}`);
            if (item.duration) lines.push(`Duration: ${item.duration} ms`);
            lines.push(`Count: ${item.count}`);
            lines.push(`Last seen: ${spotfixTechAgo(item.time, now)}`);
        });
        if (!lines.length) lines.push('None captured on this page');
        sections.push(section('Network errors', lines));
    }

    if (!sections.length) return '';
    return title('Technical data') + '<br><br>' + sections.join('<br><br>');
}


async function spotFixConfirmUserEmail(emailConfirmationToken, params) {
    const result = await spotFixUserConfirmEmailDoboard(emailConfirmationToken);
    // Save session data to LS
    setSpotfixEmail(result.email);
    spotfixStorage.setItem('spotfix_session_id', result.sessionId);
    spotfixStorage.setItem('spotfix_user_id', result.userId);
    spotfixStorage.setItem('spotfix_widget_is_closed', '0');
    await spotfixIndexedDB.init();
    wsSpotfix.connect();
    wsSpotfix.subscribe();

    // Get pending task from LS
    const pendingTaskRaw = spotfixStorage.getItem('spotfix_pending_task');
    if (!pendingTaskRaw) return null;

    let pendingTask;
    let techDataHtml = '';
    try {
        ({techDataHtml = '', ...pendingTask} = JSON.parse(pendingTaskRaw));
    } catch (error) {
        spotfixStorage.removeItem('spotfix_pending_task');
        return null;
    }

    // Form taskDetails for task creation
    const taskDetails = {
        taskTitle: pendingTask.selectedText || 'New Task',
        taskDescription: pendingTask.description || '',
        selectedData: pendingTask,
        task_type: params.task_type,
        projectToken: params.projectToken,
        projectId: params.projectId,
        accountId: params.accountId,
        taskMeta: JSON.stringify(pendingTask),
        techDataHtml: techDataHtml,
    };

    // Create task
    const createdTask = await handleCreateTask(result.sessionId, taskDetails);
    // Clear pending task
    spotfixStorage.removeItem('spotfix_pending_task');
    spotfixStorage.removeItem('spotfix-title-ls');
    spotfixStorage.removeItem('spotfix-description-ls');

    // Return created task
    return createdTask;
}

async function getTasksFullDetails(params, tasksList, currentActiveTaskId, nonRequesting = false) {
    let tasks = tasksList;
    if (tasks.length > 0) {
        const sessionId = spotfixStorage.getItem('spotfix_session_id');
        const loadActiveTaskDetails = () => Promise.all([
            getTasksAttachmenDoboard(sessionId, params.accountId, params.projectToken, currentActiveTaskId),
            getTasksCommentsDoboard(sessionId, params.accountId, params.projectToken, currentActiveTaskId),
        ]);
        const requests = [];
        if (!nonRequesting && currentActiveTaskId && +currentActiveTaskId !== 0) {
            requests.push((async () => {
                const tasksData = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
                if (!tasksData.find((item) => +item.taskId === +currentActiveTaskId)) {
                    const ans = await getTasksDoboard(
                        params.projectToken, sessionId, params.accountId, params.projectId, null, +currentActiveTaskId,
                    );
                    if (ans) {
                        await loadActiveTaskDetails();
                    }
                    tasks = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
                } else {
                    await loadActiveTaskDetails();
                }
            })());
        }
        if (!nonRequesting) {
            requests.push(getUserDoboard(sessionId, params.projectToken, params.accountId));
        }
        try {
            await Promise.all(requests);
        } catch (error) {
            console.error('SpotFix task details loading error:', error);
        }

        const [comments, attachments, users] = await Promise.all([
            spotfixIndexedDB.getAll(SPOTFIX_TABLE_COMMENTS),
            spotfixIndexedDB.getAll(SPOTFIX_TABLE_ATTACHMENT),
            spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS),
        ]);
        const foundTask = tasks.find((item) => +item.taskId === +currentActiveTaskId);

        return {
            comments: comments,
            users: users,
            task_type: foundTask?.task_type,
            attachments: attachments,
            taskStatus: foundTask?.taskStatus,
            taskName: foundTask?.taskTitle,
        };
    }
    return {comments: [], users: [], attachments: []};
}

async function getUserDetails(params, nonRequesting = false) {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    const currentUserId = spotfixStorage.getItem('spotfix_user_id');
    if (currentUserId) {
        if (!nonRequesting) {
            await getUserDoboard(sessionId, params.projectToken, params.accountId, currentUserId);
        }
        const users = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
        return users.find((user) => +user.user_id === +currentUserId) || {};
    }
}

const SPOTFIX_EMPTY_DESCRIPTION_ERROR = 'Please provide at least a few words describing the issue.';
const SPOTFIX_INITIAL_COMMENT_ATTEMPTS = 3;
let spotFixTaskWithoutComment = null;

function spotFixIsDescriptionValid(description) {
    const tmp = document.createElement('template');
    tmp.innerHTML = description || '';
    return (tmp.content.textContent || '').trim().length >= SPOTFIX_MIN_DESCRIPTION_LENGTH;
}

async function handleCreateTask(sessionId, taskDetails) {
    if (!spotFixIsDescriptionValid(taskDetails.taskDescription)) {
        throw new Error(SPOTFIX_EMPTY_DESCRIPTION_ERROR);
    }

    const taskKey = JSON.stringify([
        sessionId,
        taskDetails.accountId,
        taskDetails.projectId,
        taskDetails.projectToken,
        taskDetails.task_type,
        taskDetails.taskTitle,
        taskDetails.taskMeta,
    ]);

    let result;
    if (spotFixTaskWithoutComment && spotFixTaskWithoutComment.taskKey === taskKey) {
        result = {taskId: spotFixTaskWithoutComment.taskId};
    } else {
        spotFixTaskWithoutComment = null;
        result = await createTaskDoboard(sessionId, taskDetails);
    }
    if (!result || !result.taskId) {
        throw new Error('The spot was not created. Please try again.');
    }
    spotFixTaskWithoutComment = {taskId: result.taskId, taskKey: taskKey};

    const sign = `<br><br><br><em>The spot has been posted at the following URL <a href="${window.location.href}"><span class="task-link task-link--done">${window.location.href}</span></a></em>`;
    const commentParams = {
        projectToken: taskDetails.projectToken,
        accountId: taskDetails.accountId,
    };
    const techData = taskDetails.techDataHtml ? '<br><br>' + taskDetails.techDataHtml : '';
    const initialCommentText = taskDetails.taskDescription + techData + sign;

    let lastCommentError = null;
    for (let attempt = 1; attempt <= SPOTFIX_INITIAL_COMMENT_ATTEMPTS; attempt++) {
        try {
            result.initialComment = await addTaskComment(commentParams, result.taskId, initialCommentText);
            if (result.initialComment) {
                spotFixTaskWithoutComment = null;
                return result;
            }
        } catch (commentErr) {
            lastCommentError = commentErr;
            console.error(commentErr);
        }
        if (attempt < SPOTFIX_INITIAL_COMMENT_ATTEMPTS) {
            await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
        }
    }

    throw new Error('The spot description could not be saved. Please press the button again to retry.' +
        (lastCommentError?.message ? ` (${lastCommentError.message})` : ''));
}

async function addTaskComment(params, taskId, commentText) {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    if (!sessionId) throw new Error('No session');
    if (!params.projectToken || !params.accountId) throw new Error('Missing params');
    return await createTaskCommentDoboard(params.accountId, sessionId, taskId, commentText, params.projectToken);
}

async function getAllTasks(params, nonRequesting = false) {
    const projectToken = params.projectToken;
    const sessionId = spotfixStorage.getItem('spotfix_session_id') || '';
    const dbKey = getSpotfixDBKey();
    let tasksData = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);

    if (!nonRequesting || (!tasksData || !tasksData.length) || !wsSpotfix.isActive()) {
        try {
            await getTasksDoboard(projectToken, sessionId, params.accountId, params.projectId);
            tasksData = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
        } catch (error) {
            console.error('SpotFix tasks loading error:', error);
        }
    }

    if (dbKey !== getSpotfixDBKey()) {
        tasksData = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
    }

    storageSaveTasksCount(tasksData);
    // Get only tasks with metadata
    const filteredTaskData = tasksData.filter((task) => {
        try {
            const meta = JSON.parse(task.taskMeta);
            return !!meta && typeof meta === 'object' && !Array.isArray(meta);
        } catch (error) {
            return false;
        }
    });

    return filteredTaskData;
}

function formatDate(dateStr) {
	 const months = [
	 	'January', 'February', 'March', 'April', 'May', 'June',
	 	'July', 'August', 'September', 'October', 'November', 'December',
	 ];
	 // dateStr expected format: 'YYYY-MM-DD HH:mm:ss' or 'YYYY-MM-DDTHH:mm:ssZ'
	 if (!dateStr) return {date: '', time: ''};
	 let dateObj;
	 if (dateStr.includes('T')) {
	  dateObj = new Date(dateStr);
	 } else if (dateStr.includes(' ')) {
	  dateObj = new Date(dateStr.replace(' ', 'T'));
	 } else {
	  dateObj = new Date(dateStr);
	 }
	 if (isNaN(dateObj.getTime())) return {date: '', time: ''};

	 // Adjust to local timezone
	 const offsetMinutes = dateObj.getTimezoneOffset();
	 let localDateObj = new Date(dateObj.getTime() - offsetMinutes * 60000);

	 const month = months[localDateObj.getMonth()];
	 const day = localDateObj.getDate();
	 const date = `${month} ${day}`;
	 const hours = localDateObj.getHours().toString().padStart(2, '0');
	 const minutes = localDateObj.getMinutes().toString().padStart(2, '0');
	 const time = `${hours}:${minutes}`;
	 return {date, time};
}

function getTaskAuthorDetails(params, taskId) {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    const mockUsersData =
		[
		    {
		        'taskId': '1',
		        'taskAuthorAvatarImgSrc': 'https://s3.eu-central-1.amazonaws.com/cleantalk-ctask-atts/accounts/1/avatars/081a1b65d20fe318/m.jpg',
		        'taskAuthorName': 'Test All Issues Single Author Name',
		    },
		];

    const defaultData =
		{
		    'taskId': null,
		    'taskAuthorAvatarImgSrc': null,
		    'taskAuthorName': 'Task Author',
		};

    const data = mockUsersData.find((element) => element.taskId === taskId);
    return data === undefined ? defaultData : data;
}

function getIssuesCounterString(onPageSpotsCount, totalSpotsCount) {
    return ` (${onPageSpotsCount}/${totalSpotsCount})`;
}

// Get the author's avatar
function getAvatarSrc(author) {
    if (author && author.avatar) {
        if (typeof author.avatar === 'object' && author.avatar.m) {
            return author.avatar.m;
        } else if (typeof author.avatar === 'string') {
            return author.avatar;
        }
    }
    return null;
}

// Get the author's name
function getAuthorName(author) {
    if (author) {
        if (author.name && author.name.trim().length > 0) {
            return author.name;
        } else if (author.email && author.email.trim().length > 0) {
            return author.email;
        }
    }
    return 'Unknown Author';
}

function registerUser(taskDetails) {
    const userEmail = taskDetails.userEmail;
    const userName = taskDetails.userName;
    const projectToken = taskDetails.projectToken;
    const accountId = taskDetails.accountId;
    const pageURL = taskDetails?.selectedData?.pageURL ? taskDetails?.selectedData?.pageURL : window.location.href;

    const resultRegisterUser = (showMessageCallback) => registerUserDoboard(projectToken, accountId, userEmail, userName)
        .then((response) => {
            if (response.accountExists) {
                document.querySelector('.doboard_task_widget-accordion .doboard_task_widget-input-container').innerText = ksesFilter('Account already exists. Please, login using your password.');
                document.querySelector('.doboard_task_widget-accordion .doboard_task_widget-input-container.hidden')?.classList?.remove('hidden');
                document.getElementById('doboard_task_widget-user_name')
                    .closest('.doboard_task_widget-input-container').classList.add('hidden-container');
                document.getElementById('doboard_task_widget-user_password').focus();
                return response;
            } else if (response.sessionId) {
                spotfixStorage.setItem('spotfix_session_id', response.sessionId);
                spotfixStorage.setItem('spotfix_user_id', response.userId);
                setSpotfixEmail(response.email);
                spotfixStorage.setItem('spotfix_accounts', JSON.stringify(response.accounts || []));
                spotfixIndexedDB.init();
                spotfixStorage.setItem('spotfix_widget_is_closed', '0');
                wsSpotfix.connect();
                wsSpotfix.subscribe();
                userUpdate(projectToken, accountId);
                return response;
            } else if (response.operationStatus === 'SUCCESS' && response.operationMessage && response.operationMessage.length > 0) {
                if (typeof showMessageCallback === 'function') {
                    showMessageCallback(response.operationMessage, 'notice');
                }
                const submitButton = document.getElementById('doboard_task_widget-submit_button');
                submitButton.disabled = true;
                submitButton.innerText = ksesFilter('Create spot');
                return response;
            } else {
                throw new Error('Session ID not found in response');
            }
        })
        .catch((error) => {
            throw error;
        });

    return resultRegisterUser;
}

function loginUser(taskDetails) {
    const userEmail = taskDetails.userEmail;
    const userPassword = taskDetails.userPassword;

    return (showMessageCallback) => loginUserDoboard(userEmail, userPassword)
        .then((response) => {
            if (response.sessionId) {
                spotfixStorage.setItem('spotfix_session_id', response.sessionId);
                spotfixStorage.setItem('spotfix_user_id', response.userId);
                setSpotfixEmail(userEmail);
                spotfixStorage.setItem('spotfix_accounts', JSON.stringify(response.accounts));
                checkLogInOutButtonsVisible();
                spotfixStorage.setItem('spotfix_widget_is_closed', '0');
                spotfixIndexedDB.init();
                wsSpotfix.connect();
                wsSpotfix.subscribe();
            } else if (response.operationStatus === 'SUCCESS' && response.operationMessage && response.operationMessage.length > 0) {
                if (typeof showMessageCallback === 'function') {
                    showMessageCallback(response.operationMessage, 'notice');
                }
            } else {
                throw new Error('Session ID not found in response');
            }
        })
        .catch((error) => {
            throw error;
        });
}

function forgotPassword(userEmail) {
    return (showMessageCallback) => forgotPasswordDoboard(userEmail)
        .then((response) => {
            if (response?.operation_status === 'SUCCESS') {
                showMessageCallback('New password sent to email', 'notice');
                const forgotPasswordForm = document.getElementById('doboard_task_widget-container-login-forgot-password-form');
                const loginContainer = document.getElementById('doboard_task_widget-input-container-login');
                const submitButton = document.getElementById('doboard_task_widget-submit_button');
                if (forgotPasswordForm) {
                    forgotPasswordForm.classList.add('doboard_task_widget-hidden');
                }
                if (loginContainer) {
                    loginContainer.classList.remove('doboard_task_widget-hidden');
                    if (submitButton) {
                        submitButton.closest('.doboard_task_widget-field').classList.add('doboard_task_widget-hidden');
                    }
                }
            } else {
                throw new Error('Response error');
            }
        })
        .catch((error) => {
            throw error;
        });
}

function userUpdate(projectToken, accountId) {
    const sessionId = spotfixStorage.getItem('spotfix_session_id');
    const userId = spotfixStorage.getItem('spotfix_user_id');
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return userUpdateDoboard(projectToken, accountId, sessionId, userId, timezone);
}

function spotFixSplitUrl(url) {
    try {
        if (!url || url.trim() === '') {
            return '';
        }
        const u = new URL(url);
        const domain = u.host;

        const segments = u.pathname.split('/').filter(Boolean);

        if (segments.length === 0) {
            return domain;
        }

        const reversed = segments.reverse();
        reversed.push(domain);
        return reversed.join(' / ');
    } catch (error) {
        return '';
    }
}

function setToggleStatus(rootElement) {
    const clickHandler = () => {
        const timer = setTimeout(() => {
            spotfixStorage.setItem('spotfix_widget_is_closed', '1');
            wsSpotfix.close();
            rootElement.hide();
            clearTimeout(timer);
        }, 300);
    };
    const toggle = document.getElementById('widget_visibility');
    if (toggle) {
        toggle.checked = true;
        toggle.addEventListener('click', clickHandler);
    }
}

function checkLogInOutButtonsVisible() {
    const signInLogInButton = document.getElementById('doboard_task_widget-user_menu-signlog_button');

    if (spotfixStorage.getItem('spotfix_session_id')) {
        if (signInLogInButton) signInLogInButton.style.display = 'none';
        const loginContainer = document.getElementById('doboard_task_widget-input-container-login');
        if (loginContainer) loginContainer.style.display = 'none';
        const logoutButton = document.getElementById('doboard_task_widget-user_menu-logout_button');
        if (logoutButton) logoutButton.closest('.doboard_task_widget-user_menu-item').style.display = 'flex';
    } else {
        if (signInLogInButton) signInLogInButton.style.display = 'inline-block';
        const logoutButton = document.getElementById('doboard_task_widget-user_menu-logout_button');
        if (logoutButton) logoutButton.closest('.doboard_task_widget-user_menu-item').style.display = 'none';
        const name = document.getElementById('spotfix_user-menu_name');
        if (name) name.innerText = 'Guest';
        const email = document.getElementById('spotfix_user-menu_email');
        if (email) email.innerText = '';
        const avatarElement = document.querySelector('.doboard_task_widget-user_menu-header-avatar');
        if (avatarElement) avatarElement.src = SpotFixSVGLoader.getAsDataURI('iconAvatar');
    }
}

/**
 * Clear user menu data in menu
 */

function changeSize(container) {
    if (container && +spotfixStorage.getItem('maximize')) {
        container.classList.add('doboard_task_widget-container-maximize');
    } else if (container) {
        container.classList.remove('doboard_task_widget-container-maximize');
    }
}
function addIconPack() {
    if (SpotFixTinyMCE?.IconManager) {
        SpotFixTinyMCE.IconManager.add('icon_pack_SpotFix', {
            icons: {
                'paperclip': '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
					'<path d="M14.4648 0.522461C15.6367 0.522493 16.7612 0.987773 17.5898 1.81641C18.4185 2.64507 18.8838 3.76952 18.8838 4.94141C18.8837 6.11309 18.4183 7.23685 17.5898 8.06543L9.15625 16.4902C8.6717 16.9747 8.01428 17.247 7.3291 17.2471C6.64372 17.2471 5.98563 16.9749 5.50098 16.4902C5.01634 16.0056 4.74414 15.3475 4.74414 14.6621C4.74422 13.9769 5.01652 13.3195 5.50098 12.835L13.2842 5.06152C13.5771 4.76897 14.052 4.7688 14.3447 5.06152C14.6374 5.35457 14.6377 5.83034 14.3447 6.12305L6.5625 13.8955C6.35922 14.0988 6.24422 14.3746 6.24414 14.6621C6.24414 14.9497 6.35916 15.2254 6.5625 15.4287C6.76585 15.632 7.04154 15.7471 7.3291 15.7471C7.61656 15.747 7.89243 15.632 8.0957 15.4287L16.5293 7.00488L16.7227 6.79102C17.1482 6.27169 17.3837 5.61868 17.3838 4.94141C17.3838 4.16735 17.0766 3.42431 16.5293 2.87695C15.982 2.32963 15.2389 2.02249 14.4648 2.02246C13.691 2.02253 12.9486 2.32984 12.4014 2.87695L3.97754 11.3018C3.08624 12.1931 2.58504 13.4016 2.58496 14.6621C2.58496 15.9227 3.08617 17.1321 3.97754 18.0234C4.86885 18.9146 6.0775 19.415 7.33789 19.415C8.59844 19.415 9.80788 18.9148 10.6992 18.0234L19.123 9.59961C19.4159 9.30678 19.8907 9.30674 20.1836 9.59961C20.4763 9.8925 20.4764 10.3673 20.1836 10.6602L11.7598 19.084C10.5871 20.2566 8.99626 20.915 7.33789 20.915C5.67955 20.915 4.08866 20.2566 2.91602 19.084C1.74348 17.9113 1.08496 16.3204 1.08496 14.6621C1.08504 13.004 1.74366 11.4138 2.91602 10.2412L11.3408 1.81641C12.1694 0.987987 13.2932 0.52253 14.4648 0.522461Z" fill="#707A83"/>\n' +
					'</svg>',
                'ordered-list': '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
					'<path d="M3.20117 15.0879C3.36239 15.0879 3.50533 15.1152 3.62891 15.1699C3.75311 15.2246 3.84938 15.3007 3.91895 15.3965C3.98914 15.4915 4.02406 15.6 4.02344 15.7227C4.02486 15.8447 3.98351 15.9453 3.89844 16.0234C3.81392 16.1016 3.70614 16.1479 3.57617 16.1621V16.1787C3.75221 16.1979 3.88486 16.2521 3.97363 16.3408C4.06241 16.4289 4.10591 16.5403 4.10449 16.6738C4.10511 16.8015 4.06658 16.9151 3.98926 17.0137C3.91259 17.1121 3.80577 17.1891 3.66895 17.2451C3.53262 17.3012 3.37547 17.3301 3.19727 17.3301C3.02548 17.3301 2.87273 17.3001 2.73926 17.2412C2.60645 17.1816 2.50178 17.0995 2.42578 16.9951C2.34979 16.8907 2.31126 16.7704 2.31055 16.6348H2.90723C2.90794 16.6766 2.92051 16.7147 2.94531 16.748C2.9708 16.7806 3.00596 16.8058 3.0498 16.8242C3.09379 16.8427 3.14444 16.8525 3.20117 16.8525C3.25586 16.8525 3.30478 16.8424 3.34668 16.8232C3.38835 16.8034 3.42099 16.7759 3.44434 16.7412C3.46765 16.7065 3.47922 16.6667 3.47852 16.6221C3.47919 16.5781 3.46516 16.5389 3.4375 16.5049C3.41056 16.471 3.373 16.4439 3.32422 16.4248C3.27521 16.4056 3.21822 16.3965 3.1543 16.3965H2.93262V15.9873H3.1543C3.213 15.9873 3.26495 15.978 3.30957 15.959C3.35485 15.9399 3.3902 15.9128 3.41504 15.8789C3.44055 15.8449 3.45378 15.8056 3.45312 15.7617C3.45384 15.7191 3.44318 15.6811 3.42188 15.6484C3.40057 15.6158 3.37036 15.5907 3.33203 15.5723C3.29442 15.5538 3.25083 15.5439 3.20117 15.5439C3.14728 15.544 3.0992 15.5541 3.05664 15.5732C3.01479 15.5924 2.98117 15.6183 2.95703 15.6523C2.93296 15.6863 2.92071 15.7257 2.91992 15.7695H2.35352C2.3543 15.6362 2.39053 15.5182 2.46289 15.416C2.53604 15.3138 2.63657 15.234 2.76367 15.1758C2.89074 15.1176 3.03649 15.0879 3.20117 15.0879Z" fill="#707A83"/>\n' +
					'<path d="M19.25 15.75C19.6641 15.7502 20 16.0859 20 16.5C20 16.9141 19.6641 17.2498 19.25 17.25H7.33301C6.91896 17.2498 6.58301 16.9141 6.58301 16.5C6.58301 16.0859 6.91896 15.7502 7.33301 15.75H19.25Z" fill="#707A83"/>\n' +
					'<path d="M3.13965 9.58789C3.31434 9.5879 3.46593 9.61577 3.59375 9.67188C3.72211 9.72721 3.82106 9.80558 3.89062 9.90625C3.96094 10.0071 3.99609 10.1261 3.99609 10.2617C3.99606 10.3454 3.97904 10.4288 3.94434 10.5117C3.90959 10.594 3.84681 10.6852 3.75684 10.7852C3.66666 10.8853 3.53819 11.0051 3.37207 11.1436L3.16699 11.3145V11.3271H4.01953V11.7998H2.34473V11.374L3.15918 10.7002C3.21301 10.6556 3.2586 10.6132 3.29688 10.5742C3.33592 10.5345 3.36613 10.494 3.38672 10.4521C3.40803 10.4102 3.41895 10.3636 3.41895 10.3125C3.41893 10.2566 3.40684 10.2086 3.38281 10.1689C3.35938 10.1292 3.32608 10.0985 3.28418 10.0771C3.24235 10.0552 3.19421 10.044 3.13965 10.0439C3.0851 10.0439 3.03694 10.0552 2.99512 10.0771C2.95394 10.0992 2.92116 10.1312 2.89844 10.1738C2.87571 10.2164 2.86426 10.269 2.86426 10.3301H2.30176C2.30176 10.1768 2.33651 10.0443 2.40527 9.93359C2.47413 9.82286 2.57165 9.73739 2.69727 9.67773C2.82298 9.61808 2.97061 9.58789 3.13965 9.58789Z" fill="#707A83"/>\n' +
					'<path d="M19.25 10.25C19.6641 10.2502 20 10.5859 20 11C20 11.4141 19.6641 11.7498 19.25 11.75H7.33301C6.91896 11.7498 6.58301 11.4141 6.58301 11C6.58301 10.5859 6.91896 10.2502 7.33301 10.25H19.25Z" fill="#707A83"/>\n' +
					'<path d="M3.41406 6.2998H2.82227V4.66309H2.80957L2.33203 4.94922V4.44629L2.86914 4.11816H3.41406V6.2998Z" fill="#707A83"/>\n' +
					'<path d="M19.25 4.75C19.6641 4.75018 20 5.0859 20 5.5C20 5.9141 19.6641 6.24982 19.25 6.25H7.33301C6.91896 6.2498 6.58301 5.91409 6.58301 5.5C6.58301 5.08591 6.91896 4.7502 7.33301 4.75H19.25Z" fill="#707A83"/>\n' +
					'</svg>',
                'screenshot': '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
					'<path fill-rule="evenodd" clip-rule="evenodd" d="M14.667 13C15.352 13.0001 16.0088 13.2724 16.4932 13.7568C16.9776 14.2412 17.2499 14.898 17.25 15.583C17.25 16.2682 16.9776 16.9257 16.4932 17.4102C16.0088 17.8944 15.3519 18.1669 14.667 18.167C13.9818 18.167 13.3243 17.8946 12.8398 17.4102C12.3554 16.9257 12.083 16.2682 12.083 15.583C12.0831 14.8981 12.3556 14.2412 12.8398 13.7568C13.3243 13.2724 13.9818 13 14.667 13ZM14.667 14.5C14.3797 14.5 14.1036 14.6142 13.9004 14.8174C13.6974 15.0205 13.5831 15.2959 13.583 15.583C13.583 15.8703 13.6972 16.1464 13.9004 16.3496C14.1036 16.5528 14.3797 16.667 14.667 16.667C14.9541 16.6669 15.2295 16.5526 15.4326 16.3496C15.6358 16.1464 15.75 15.8703 15.75 15.583C15.7499 15.2958 15.6357 15.0205 15.4326 14.8174C15.2295 14.6143 14.9542 14.5001 14.667 14.5Z" fill="#707A83"/>\n' +
					'<path fill-rule="evenodd" clip-rule="evenodd" d="M16.4551 9.34277C16.562 9.35633 16.6673 9.38342 16.7676 9.42285L16.915 9.49219L17.0518 9.57812C17.1393 9.6412 17.2188 9.71518 17.2881 9.79785L17.3848 9.92871L18.6504 11.8945H19.6172C19.745 11.8946 19.8722 11.9132 19.9941 11.9502L20.1143 11.9932L20.2295 12.0479C20.3045 12.088 20.3756 12.1355 20.4414 12.1895L20.5361 12.2754L20.6221 12.3691C20.676 12.4349 20.7236 12.506 20.7637 12.5811L20.8184 12.6963L20.8613 12.8174C20.8982 12.9393 20.917 13.0665 20.917 13.1943V19.6162C20.917 19.7869 20.8837 19.9566 20.8184 20.1143C20.7531 20.2717 20.6566 20.4146 20.5361 20.5352C20.4155 20.6558 20.2719 20.7521 20.1143 20.8174C19.9568 20.8826 19.7876 20.9159 19.6172 20.916H9.7168C9.54633 20.916 9.37725 20.8826 9.21973 20.8174C9.06208 20.7521 8.91853 20.6558 8.79785 20.5352C8.67731 20.4146 8.58092 20.2718 8.51562 20.1143C8.45029 19.9565 8.41699 19.7869 8.41699 19.6162V13.1943C8.41699 12.8496 8.55416 12.5192 8.79785 12.2754L8.89355 12.1885C9.12475 11.9993 9.41542 11.8946 9.7168 11.8945H10.6836L11.9492 9.92871L12.0459 9.79785C12.1498 9.67401 12.2763 9.57012 12.4189 9.49219C12.6096 9.38824 12.8239 9.33318 13.041 9.33301H16.293L16.4551 9.34277ZM11.8848 12.7988C11.7672 12.9812 11.6054 13.1313 11.415 13.2354C11.2245 13.3393 11.0101 13.3943 10.793 13.3945H9.91699V19.416H19.417V13.3945H18.541C18.3239 13.3944 18.1096 13.3393 17.9189 13.2354C17.7285 13.1314 17.5668 12.9812 17.4492 12.7988L16.1836 10.833H13.1504L11.8848 12.7988Z" fill="#707A83"/>\n' +
					'<path d="M2.75 15.75C3.16421 15.75 3.5 16.0858 3.5 16.5V18.5H5.04199C5.45606 18.5002 5.79199 18.8359 5.79199 19.25C5.79199 19.6641 5.45606 19.9998 5.04199 20H2.75C2.33579 20 2 19.6642 2 19.25V16.5C2 16.0858 2.33579 15.75 2.75 15.75Z" fill="#707A83"/>\n' +
					'<path d="M2.75 7.95801C3.1641 7.95801 3.49982 8.29394 3.5 8.70801V13.292C3.49982 13.7061 3.16411 14.042 2.75 14.042C2.33589 14.042 2.00018 13.7061 2 13.292V8.70801C2.00018 8.29394 2.3359 7.95801 2.75 7.95801Z" fill="#707A83"/>\n' +
					'<path d="M19.25 7.04199C19.6642 7.04199 20 7.37778 20 7.79199V9.16699C19.9998 9.58106 19.6641 9.91699 19.25 9.91699C18.8359 9.91699 18.5002 9.58106 18.5 9.16699V7.79199C18.5 7.37778 18.8358 7.04199 19.25 7.04199Z" fill="#707A83"/>\n' +
					'<path d="M5.5 2C5.91421 2 6.25 2.33579 6.25 2.75C6.25 3.16421 5.91421 3.5 5.5 3.5H3.5V5.5C3.5 5.91421 3.16421 6.25 2.75 6.25C2.33579 6.25 2 5.91421 2 5.5V2.75C2 2.33579 2.33579 2 2.75 2H5.5Z" fill="#707A83"/>\n' +
					'<path d="M19.25 2C19.6642 2 20 2.33579 20 2.75V5.04199C19.9998 5.45606 19.6641 5.79199 19.25 5.79199C18.8359 5.79199 18.5002 5.45606 18.5 5.04199V3.5H16.5C16.0858 3.5 15.75 3.16421 15.75 2.75C15.75 2.33579 16.0858 2 16.5 2H19.25Z" fill="#707A83"/>\n' +
					'<path d="M13.292 2C13.7061 2.00018 14.042 2.33589 14.042 2.75C14.042 3.16411 13.7061 3.49982 13.292 3.5H8.70801C8.29394 3.49982 7.95801 3.1641 7.95801 2.75C7.95801 2.3359 8.29394 2.00018 8.70801 2H13.292Z" fill="#707A83"/>\n' +
					'</svg>\n',
                'unordered-list': '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
					'<path d="M2.75879 15.75C3.17279 15.7502 3.50879 16.0859 3.50879 16.5C3.50879 16.9141 3.17279 17.2498 2.75879 17.25H2.75C2.33579 17.25 2 16.9142 2 16.5C2 16.0858 2.33579 15.75 2.75 15.75H2.75879Z" fill="#707A83"/>\n' +
					'<path d="M19.25 15.75C19.6641 15.7502 20 16.0859 20 16.5C20 16.9141 19.6641 17.2498 19.25 17.25H7.33301C6.91896 17.2498 6.58301 16.9141 6.58301 16.5C6.58301 16.0859 6.91896 15.7502 7.33301 15.75H19.25Z" fill="#707A83"/>\n' +
					'<path d="M2.75879 10.25C3.17279 10.2502 3.50879 10.5859 3.50879 11C3.50879 11.4141 3.17279 11.7498 2.75879 11.75H2.75C2.33579 11.75 2 11.4142 2 11C2 10.5858 2.33579 10.25 2.75 10.25H2.75879Z" fill="#707A83"/>\n' +
					'<path d="M19.25 10.25C19.6641 10.2502 20 10.5859 20 11C20 11.4141 19.6641 11.7498 19.25 11.75H7.33301C6.91896 11.7498 6.58301 11.4141 6.58301 11C6.58301 10.5859 6.91896 10.2502 7.33301 10.25H19.25Z" fill="#707A83"/>\n' +
					'<path d="M2.75879 4.75C3.17279 4.75025 3.50879 5.08594 3.50879 5.5C3.50879 5.91406 3.17279 6.24975 2.75879 6.25H2.75C2.33579 6.25 2 5.91421 2 5.5C2 5.08579 2.33579 4.75 2.75 4.75H2.75879Z" fill="#707A83"/>\n' +
					'<path d="M19.25 4.75C19.6641 4.75018 20 5.0859 20 5.5C20 5.9141 19.6641 6.24982 19.25 6.25H7.33301C6.91896 6.2498 6.58301 5.91409 6.58301 5.5C6.58301 5.08591 6.91896 4.7502 7.33301 4.75H19.25Z" fill="#707A83"/>\n' +
					'</svg>',
                'bold': '<svg width="22" height="22" viewBox="0 0 22 22" fill="none"\n' +
					'xmlns="http://www.w3.org/2000/svg">\n' +
					'<path fill-rule="evenodd" clip-rule="evenodd"\n' +
					'd="M12.833 2.91699C14.0044 2.91699 15.1278 3.38265 15.9561 4.21094C16.7843 5.03922 17.25 6.16261 17.25 7.33398C17.2499 8.50524 16.7843 9.62882 15.9561 10.457C15.8706 10.5424 15.7809 10.6226 15.6895 10.7002C16.1237 10.9126 16.5248 11.1957 16.873 11.5439C17.7012 12.3722 18.167 13.4957 18.167 14.667C18.1669 15.8382 17.7013 16.9618 16.873 17.79C16.0448 18.6182 14.9213 19.083 13.75 19.083H5.5C5.08579 19.083 4.75 18.7472 4.75 18.333V3.66699C4.75 3.25278 5.08579 2.91699 5.5 2.91699H12.833ZM6.25 17.583H13.75C14.5235 17.583 15.2655 17.2764 15.8125 16.7295C16.3594 16.1826 16.6669 15.4404 16.667 14.667C16.667 13.8935 16.3594 13.1515 15.8125 12.6045C15.2655 12.0575 14.5235 11.75 13.75 11.75H6.25V17.583ZM6.25 10.25H12.833C13.6064 10.25 14.3486 9.94326 14.8955 9.39648C15.4424 8.84958 15.7499 8.10741 15.75 7.33398C15.75 6.56044 15.4425 5.81847 14.8955 5.27148C14.3485 4.7245 13.6066 4.41699 12.833 4.41699H6.25V10.25Z"\n' +
					'fill="#707A83"/></svg>',
                'italic': '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
					'<path d="M17.417 2.91699C17.831 2.91719 18.167 3.2529 18.167 3.66699C18.167 4.08108 17.831 4.41679 17.417 4.41699H14.2695L9.33203 17.583H12.833C13.2472 17.583 13.583 17.9188 13.583 18.333C13.583 18.7472 13.2472 19.083 12.833 19.083H4.58301C4.16896 19.0828 3.83301 18.7471 3.83301 18.333C3.83301 17.9189 4.16896 17.5832 4.58301 17.583H7.73047L12.668 4.41699H9.16699C8.75278 4.41699 8.41699 4.08121 8.41699 3.66699C8.41699 3.25278 8.75278 2.91699 9.16699 2.91699H17.417Z" fill="#707A83"/>\n' +
					'</svg>',
                'strike-through': '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
					'<path d="M17.875 10.25C18.2892 10.25 18.625 10.5858 18.625 11C18.625 11.4142 18.2892 11.75 17.875 11.75H15.3926C16.1188 12.5542 16.5625 13.6179 16.5625 14.7812C16.5625 17.2751 14.5251 19.3124 12.0312 19.3125H9.96875C7.61343 19.3124 5.66563 17.4955 5.45605 15.1934C5.41856 14.781 5.72253 14.4157 6.13477 14.3779C6.54713 14.3404 6.91247 14.6443 6.9502 15.0566C7.09006 16.5946 8.39732 17.8124 9.96875 17.8125H12.0312C13.6966 17.8124 15.0625 16.4467 15.0625 14.7812C15.0625 13.1158 13.6966 11.7501 12.0312 11.75H4.125C3.71079 11.75 3.375 11.4142 3.375 11C3.375 10.5858 3.71079 10.25 4.125 10.25H17.875Z" fill="#707A83"/>\n' +
					'<path d="M12.0312 2.6875C14.3869 2.6875 16.3337 4.50478 16.5439 6.80664C16.5816 7.21903 16.2776 7.58424 15.8652 7.62207C15.4528 7.65973 15.0875 7.35577 15.0498 6.94336C14.9093 5.40491 13.6025 4.1875 12.0312 4.1875H9.96875C8.30328 4.1875 6.9375 5.55328 6.9375 7.21875C6.9375 7.71424 7.05778 8.18093 7.27051 8.59375C7.46023 8.96192 7.3154 9.41472 6.94727 9.60449C6.57909 9.79422 6.12628 9.6494 5.93652 9.28125C5.61713 8.66145 5.4375 7.95939 5.4375 7.21875C5.4375 4.72485 7.47485 2.6875 9.96875 2.6875H12.0312Z" fill="#707A83"/>\n' +
					'</svg>',
                'underline': '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
					'<path d="M18.334 18.5C18.7479 18.5004 19.084 18.836 19.084 19.25C19.084 19.664 18.7479 19.9996 18.334 20H3.66699C3.25278 20 2.91699 19.6642 2.91699 19.25C2.91699 18.8358 3.25278 18.5 3.66699 18.5H18.334Z" fill="#707A83"/>\n' +
					'<path d="M16.5 2C16.9142 2 17.25 2.33579 17.25 2.75V9.16699C17.2499 10.8245 16.591 12.4139 15.4189 13.5859C14.2469 14.7579 12.6575 15.417 11 15.417C9.34247 15.417 7.75314 14.7579 6.58105 13.5859C5.40903 12.4139 4.75009 10.8245 4.75 9.16699V2.75C4.75 2.33579 5.08579 2 5.5 2C5.91421 2 6.25 2.33579 6.25 2.75V9.16699C6.25009 10.4267 6.75088 11.6347 7.6416 12.5254C8.53238 13.4161 9.7403 13.917 11 13.917C12.2597 13.917 13.4676 13.4161 14.3584 12.5254C15.2491 11.6347 15.7499 10.4267 15.75 9.16699V2.75C15.75 2.33579 16.0858 2 16.5 2Z" fill="#707A83"/>\n' +
					'</svg>',
                'quote': '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
					'<path fill-rule="evenodd" clip-rule="evenodd" d="M7.7002 3.65039C8.21285 3.65046 8.69041 3.87329 9.03125 4.24512C9.36994 4.61478 9.5498 5.1036 9.5498 5.60059V11C9.5498 12.5956 9.25596 13.9528 8.46484 15.1611C7.68229 16.3563 6.4632 17.3296 4.75977 18.2588C4.39633 18.457 3.94071 18.3231 3.74219 17.96C3.54388 17.5964 3.67753 17.1408 4.04102 16.9424C5.63696 16.0718 6.61759 15.2444 7.20996 14.3398C7.68479 13.6146 7.93975 12.7885 8.01953 11.75H3.2998C2.78726 11.7499 2.31053 11.527 1.96973 11.1553C1.631 10.7857 1.45029 10.2977 1.4502 9.80078V5.60059C1.4502 5.10346 1.63083 4.61482 1.96973 4.24512C2.31052 3.87345 2.7873 3.6505 3.2998 3.65039H7.7002ZM3.2998 5.15039C3.2292 5.1505 3.14672 5.18082 3.0752 5.25879C3.00155 5.33918 2.9502 5.46125 2.9502 5.60059V9.80078C2.95029 9.94001 3.00158 10.0623 3.0752 10.1426C3.14668 10.2204 3.22927 10.2499 3.2998 10.25H8.0498V5.60059C8.0498 5.46127 7.99843 5.33918 7.9248 5.25879C7.85322 5.18075 7.77084 5.15046 7.7002 5.15039H3.2998Z" fill="#707A83"/>\n' +
					'<path fill-rule="evenodd" clip-rule="evenodd" d="M18.7002 3.65039C19.2129 3.65046 19.6904 3.87329 20.0312 4.24512C20.3699 4.61478 20.5498 5.10361 20.5498 5.60059V11C20.5498 12.5956 20.256 13.9528 19.4648 15.1611C18.6823 16.3563 17.4632 17.3296 15.7598 18.2588C15.3963 18.457 14.9407 18.3231 14.7422 17.96C14.5439 17.5964 14.6775 17.1408 15.041 16.9424C16.637 16.0718 17.6176 15.2444 18.21 14.3398C18.6848 13.6146 18.9398 12.7885 19.0195 11.75H14.2998C13.7873 11.7499 13.3105 11.527 12.9697 11.1553C12.631 10.7857 12.4503 10.2977 12.4502 9.80078V5.60059C12.4502 5.10346 12.6308 4.61482 12.9697 4.24512C13.3105 3.87345 13.7873 3.6505 14.2998 3.65039H18.7002ZM14.2998 5.15039C14.2292 5.1505 14.1467 5.18082 14.0752 5.25879C14.0016 5.33918 13.9502 5.46125 13.9502 5.60059V9.80078C13.9503 9.94001 14.0016 10.0623 14.0752 10.1426C14.1467 10.2204 14.2293 10.2499 14.2998 10.25H19.0498V5.60059C19.0498 5.46127 18.9984 5.33918 18.9248 5.25879C18.8532 5.18075 18.7708 5.15046 18.7002 5.15039H14.2998Z" fill="#707A83"/>\n' +
					'</svg>',
                'sendComment': '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
                    '<path d="M20.0693 0.0839539C21.2155 -0.316538 22.3165 0.784532 21.916 1.93073L15.2318 21.0302C14.7974 22.2689 13.0714 22.3389 12.5389 21.1397L9.31353 13.8834L13.8532 9.34265C14.0026 9.18225 14.084 8.97011 14.0801 8.75091C14.0763 8.53171 13.9875 8.32257 13.8325 8.16755C13.6774 8.01252 13.4683 7.92372 13.2491 7.91986C13.0299 7.91599 12.8178 7.99735 12.6574 8.14681L8.11657 12.6865L0.860336 9.4611C-0.338883 8.92749 -0.26781 7.20255 0.969766 6.76822L20.0693 0.0839539Z" fill="#22A475"/>'+
                '</svg>',
            },
        });
    }
}

function formatToDotMonthDate(dateString) {
    if (dateString) {
        const date = new Date(dateString.replace(' ', 'T'));

        const day = String(date.getDate()).padStart(2, '0');
        const month = date.toLocaleString('en-GB', {month: 'short'});
        const year = date.getFullYear();

        return `${day}.${month}.${year}`;
    } else return '';
}

function getSafeUrl(url) {
    try {
        const parsed = new URL(url, 'https://dummy-base.com');

        if (['http:', 'https:', 'mailto:'].includes(parsed.protocol)) {
            return url;
        }
    } catch (e) {
    }
    return '#';
}

function spotFixGetTaskBaseUrl(taskMeta) {
    let baseUrl = '';
    try {
        const meta = (typeof taskMeta === 'string' ? JSON.parse(taskMeta) : taskMeta) || {};
        const safePageUrl = meta.pageURL ? getSafeUrl(meta.pageURL) : '';
        baseUrl = safePageUrl ? safePageUrl.split('#')[0] : '';
    } catch (e) {}
    return baseUrl || window.location.href.split('#')[0];
}

function spotFixGetSpotLink(task) {
    return `${spotFixGetTaskBaseUrl(task?.taskMeta)}#spotfix_${task?.taskId}`;
}

function initSpotfixWidget({horizontalPosition}) {
    const spotfixWrapedWidget = document.querySelector('.doboard_task_widget-wrap');
    if (!spotfixWrapedWidget) return () => {};

    const state = {
        isDragging: false,
        hasDragged: false,
        startY: 0,
        startBottom: 0,
    };

    const controller = new AbortController();
    const signal = controller.signal;

    setupBaseWidgetStyles(spotfixWrapedWidget, signal);
    restoreWidgetPosition(spotfixWrapedWidget, 'doboardWidgetPosBottom');

    const dragHandle = createDragHandle({widget: spotfixWrapedWidget, horizontalPosition});

    setupHoverEffects(spotfixWrapedWidget, dragHandle, state, signal);
    setupDragAndDropEvents(spotfixWrapedWidget, dragHandle, state, 'doboardWidgetPosBottom', signal);

    return function destroy() {
        controller.abort();
        dragHandle.remove();
    };
}

function setupBaseWidgetStyles(widget, signal) {
    widget.style.position = 'fixed';
    widget.style.top = 'auto';
    widget.style.cursor = 'pointer';
    widget.style.userSelect = 'none';

    widget.addEventListener('dragstart', (e) => e.preventDefault(), { signal });
}

function restoreWidgetPosition(widget, storageKey) {
    const savedBottom = spotfixStorage.getItem(storageKey);
    if (savedBottom && savedBottom !== 'NaNpx') {
        const containerBottom = window.innerHeight - widget.parentElement.getBoundingClientRect().bottom;
        const maxBottom = Math.max(window.innerHeight - widget.offsetHeight - containerBottom, 0);
        widget.style.bottom = Math.min(parseFloat(savedBottom) || 0, maxBottom) + 'px';
    }
}

function createDragHandle({widget, horizontalPosition}) {
    const dragHandle = document.createElement('div');
    dragHandle.classList.add(horizontalPosition === 'left' ? 'spotfix-draganddrop-trigger-left' : 'spotfix-draganddrop-trigger');
    dragHandle.innerHTML = `<img src='${SpotFixSVGLoader.getAsDataURI('iconDragAndDrop')}'/>`;

    widget.appendChild(dragHandle);
    return dragHandle;
}

function setupHoverEffects(widget, dragHandle, state, signal) {
    widget.addEventListener('mouseenter', () => {
        dragHandle.style.opacity = '1';
    }, { signal });

    widget.addEventListener('mouseleave', () => {
        if (!state.isDragging) {
            dragHandle.style.opacity = '0';
        }
    }, { signal });
}

function setupDragAndDropEvents(widget, dragHandle, state, storageKey, signal) {
    widget.addEventListener('mousedown', () => {
        state.hasDragged = false;
    }, { signal });

    dragHandle.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        e.stopPropagation();

        state.isDragging = true;
        state.hasDragged = false;
        state.startY = e.clientY;

        const computedStyle = window.getComputedStyle(widget);
        state.startBottom = parseFloat(computedStyle.bottom) || 0;

        widget.style.top = 'auto';
        widget.style.margin = '0';
        widget.style.transform = 'none';
        dragHandle.style.cursor = 'grabbing';
    }, { signal });

    document.addEventListener('mousemove', (e) => {
        if (!state.isDragging) return;

        const deltaY = e.clientY - state.startY;
        if (Math.abs(deltaY) > 3) {
            state.hasDragged = true;
        }

        let newBottom = state.startBottom - deltaY;
        const maxBottom = window.innerHeight - widget.offsetHeight;

        if (newBottom < 0) newBottom = 0;
        if (newBottom > maxBottom) newBottom = maxBottom;

        widget.style.bottom = newBottom + 'px';
    }, { signal });

    const stopDrag = () => {
        if (state.isDragging) {
            state.isDragging = false;
            dragHandle.style.cursor = '';

            if (!widget.matches(':hover')) {
                dragHandle.style.opacity = '0';
            }

            spotfixStorage.setItem(storageKey, widget.style.bottom);

            setTimeout(() => {
                state.hasDragged = false;
            }, 50);
        }
    };

    document.addEventListener('mouseup', stopDrag, { signal });
    document.addEventListener('mouseleave', stopDrag, { signal });

    widget.addEventListener('click', (e) => {
        if (state.hasDragged) {
            e.preventDefault();
            e.stopPropagation();
        }
    }, { capture: true, signal });
}

/**
 * Widget class to create a task widget
 */
class CleanTalkWidgetDoboard {
    selectedText = '';
    selectedData = {};
    new_task_type = 'PUBLIC';
    widgetElement = null;
    params = {};
    currentActiveTaskId = 0;
    savedIssuesQuantityOnPage = 0;
    savedIssuesQuantityAll = 0;
    allTasksData = {};
    srcVariables = {};
    placeholderInAttributeCache = new Map();

    /**
     * Constructor
     */
    constructor(selectedData, type, timerToOpenWrap, taskData) {
        this.selectedData = selectedData || '';
        this.timerToOpenWrap = timerToOpenWrap;
        this.selectedText = selectedData?.selectedText || '';
        this.descriptionText = spotfixStorage.getItem('spotfix-description-ls') || '';
        this.srcVariables = {
            buttonCloseScreen: SpotFixSVGLoader.getAsDataURI('buttonCloseScreen'),
            iconEllipsesMore: SpotFixSVGLoader.getAsDataURI('iconEllipsesMore'),
            iconPlus: SpotFixSVGLoader.getAsDataURI('iconPlus'),
            iconMaximize: +spotfixStorage.getItem('maximize')
                ? SpotFixSVGLoader.getAsDataURI('iconMinimize')
                : SpotFixSVGLoader.getAsDataURI('iconMaximize'),
            iconPublic: SpotFixSVGLoader.getAsDataURI('iconPublic'),
            iconPublicSmall: SpotFixSVGLoader.getAsDataURI('iconPublicSmall'),
            iconLockSmall: SpotFixSVGLoader.getAsDataURI('iconLockSmall'),
            chevronBack: SpotFixSVGLoader.getAsDataURI('chevronBack'),
            buttonPaperClip: SpotFixSVGLoader.getAsDataURI('buttonPaperClip'),
            buttonSendMessage: SpotFixSVGLoader.getAsDataURI('buttonSendMessage'),
            logoDoBoardGreen: SpotFixSVGLoader.getAsDataURI('logoDoBoardGreen'),
            logoDoBoardWrap: SpotFixSVGLoader.getAsDataURI('logoDoBoardWrap'),
            iconSpotWidgetWrapPencil: SpotFixSVGLoader.getAsDataURI('iconSpotWidgetWrapPencil'),
            iconMarker: SpotFixSVGLoader.getAsDataURI('iconMarker'),
            iconSpotPublic: SpotFixSVGLoader.getAsDataURI('iconSpotPublic'),
            iconSpotPrivate: SpotFixSVGLoader.getAsDataURI('iconSpotPrivate'),
            iconLinkChain: SpotFixSVGLoader.getAsDataURI('iconLinkChain'),
            iconLinkChainDark: SpotFixSVGLoader.getAsDataURI('iconLinkChainDark'),
            iconFinishedTitle: SpotFixSVGLoader.getAsDataURI('iconFinishedTitle'),
            iconTwoSidesArrows: SpotFixSVGLoader.getAsDataURI('iconTwoSidesArrows'),
            iconMute: SpotFixSVGLoader.getAsDataURI('iconMute'),
            iconListMinimalisticDark: SpotFixSVGLoader.getAsDataURI('iconListMinimalisticDark'),
            iconHighlight: SpotFixSVGLoader.getAsDataURI('iconHighlight'),
            iconLockDark: SpotFixSVGLoader.getAsDataURI('iconLockDark'),
            iconPublicDark: SpotFixSVGLoader.getAsDataURI('iconPublicDark'),
            iconGuestAvatar: SpotFixSVGLoader.getAsDataURI('iconGuestAvatar'),
        };

        if (taskData && +taskData?.taskId){
            this.currentActiveTaskId = +taskData.taskId;
        }
        if (taskData && +taskData?.commentId){
            this.currentActiveCommentId = +taskData.commentId;
        }

        this.fileUploader = new FileUploader(this.escapeHtml);
        this.init(type);
    }

    /**
     * Initialize the widget
     */
    async init(type) {
        const config = window.SpotfixWidgetConfig;
        this.params = this.getParams();
        this.new_task_type = config?.taskDefaultMode === "PRIVATE" ? "REGULAR" : "PUBLIC";
        // Check if email_confirmation_token is in URL
        const urlParams = new URLSearchParams(window.location.search);
        const emailToken = urlParams.get('email_confirmation_token');
        if (emailToken) {
            try {
                // Confirm email and create task
                const createdTask = await spotFixConfirmUserEmail(emailToken, {...this.params, task_type: this.new_task_type});
                this.allTasksData = await getAllTasks(this.params, this.nonRequesting);
                if (createdTask?.taskId) {
                    // Open task interface
                    this.currentActiveTaskId = createdTask.taskId;
                    type = 'concrete_issue';
                } else if (type === 'wrap') {
                    type = 'all_issues';
                }
                storageSetWidgetIsClosed(false);
                // Clear email_confirmation_token from URL
                urlParams.delete('email_confirmation_token');
                const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '');
                window.history.replaceState({}, document.title, newUrl);
            } catch (err) {
                this.registrationShowMessage('Error confirming email: ' + err.message, 'error');
            }
        } else {
            // Load all tasks
            const isWidgetClosed = spotfixStorage.getItem('spotfix_widget_is_closed');
            const isTasksLoadNeeded = type !== 'create_issue' && type !== 'all_issues';
            if (((isWidgetClosed && !this.selectedText) || !isWidgetClosed) && isTasksLoadNeeded) {
                const tasksRequest = getAllTasks(this.params, this.nonRequesting);
                this.allTasksData = type === 'wrap'
                    ? await Promise.race([
                        tasksRequest,
                        new Promise((resolve) => setTimeout(() => resolve([]), SPOTFIX_WRAP_TASKS_TIMEOUT)),
                    ])
                    : await tasksRequest;
            }
        }

        // Check if any task has updates
        let taskHasSiteOwnerUpdate;

        if (storageTasksHasUnreadUpdates()) {
            taskHasSiteOwnerUpdate = true;
        } else {
            if (type === 'wrap_review') {
                try {
                    taskHasSiteOwnerUpdate = await checkIfTasksHasSiteOwnerUpdates(
                        this.allTasksData,
                        this.params
                    );
                } catch (error) {
                    console.error('SpotFix tasks updates check error:', error);
                }
            }
        }
        storageSaveTasksUpdateData(this.allTasksData);
        if (!storageWidgetCloseIsSet()) {
            storageSetWidgetIsClosed(false);
        }
        //check to show if any task has site owner updates
        if (taskHasSiteOwnerUpdate) {

            storageSetWidgetIsClosed(false);
        }
        this.widgetElement = await this.createWidgetElement(type);
        if (type === 'all_issues') {
            storageSaveTasksUpdateData(this.allTasksData);
        }
        this.bindWidgetInputsInteractive();

    }

    getParams() {
        const script = document.querySelector(`script[src*="doboard-widget-bundle."]`);
        let params ={}

        if ( script && script.src) {
            const url = new URL(script.src);
            params = Object.fromEntries(url.searchParams.entries());
            const config = typeof window.spotfixConfig === 'object' && window.spotfixConfig ? window.spotfixConfig : null;

            // Fallback to spotfixConfig when URL has no params or they are incomplete (e.g. WordPress plugin)
            params = {
                ...params,
                projectToken: params.projectToken || config?.projectToken || '',
                projectId: params.projectId || config?.projectId || '',
                accountId: params.accountId || config?.accountId || ''
            };

        } else {
            const data = document.querySelector('script[data-spotfix="SpotFix"]')
            params = {
                projectToken: data?.dataset?.projecttoken || '',
                projectId: data?.dataset?.projectid || '',
                accountId: data?.dataset?.accountid || ''
            };
        }

        if ( ! params.projectToken || ! params.accountId || ! params.projectId ) {
            throw new Error('Necessary script params not provided');
        }

        if (params.accountId) {
            spotfixStorage.setItem('spotfix_company_id', params.accountId);
        }
        if (params.projectToken) {
            spotfixStorage.setItem('spotfix_project_token', params.projectToken);
        }
        return params;
    }

    /**
     * Binding events to create a task
     */
    bindCreateTaskEvents(data) {
        const submitButton = document.getElementById('doboard_task_widget-submit_button');

        if (submitButton) {
            submitButton.addEventListener('click', async () => {
                if (this.isSubmittingTask) {
                    return;
                }

                // Check required fields: Report about and Description
                const taskTitleElement = document.getElementById('doboard_task_widget-title');
                const taskTitle = taskTitleElement.value;
                if ( ! taskTitle ) {
                    taskTitleElement.style.borderColor = 'red';
                    taskTitleElement.focus();
                    taskTitleElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${taskTitleElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${taskTitleElement.id}"]`).style.color = 'red';
                    return;
                }
                const taskDescriptionElement = document.getElementById('doboard_task_widget-description')
                const taskDescription = this.getCreateTaskDescription(
                    taskDescriptionElement.value || data.descriptionText);

                if ( ! this.updateCreateTaskSubmitState(taskDescription) ) {
                    return;
                }

                // if ( ! taskDescription ) {
                //     taskDescriptionElement.style.borderColor = 'red';
                //     taskDescriptionElement.focus();
                //     taskDescriptionElement.addEventListener('input', function() {
                //         this.style.borderColor = '';
                //     });
                //     return;
                // }

                // If login section is open, check required fields: Nickname, Email
                let userName = '';
                let userEmail = '';
                let userPassword = '';
                const loginSectionElement = document.querySelector('.doboard_task_widget-login');
                const sessionIdExists = !!spotfixStorage.getItem('spotfix_session_id');

                if ( !sessionIdExists && loginSectionElement && loginSectionElement.classList.contains('active') ) {
                    const userEmailElement = document.getElementById('doboard_task_widget-user_email');
                    const userNameElement = document.getElementById('doboard_task_widget-user_name');
                    const userPasswordElement = document.getElementById('doboard_task_widget-user_password');

                    userEmail = userEmailElement.value;
                    if ( ! userEmail ) {
                        userEmailElement.style.borderColor = 'red';
                        userEmailElement.focus();
                        userEmailElement.addEventListener('input', function() {
                            this.style.borderColor = '';
                            document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                        });
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                        return;
                    }

                    // This is the registration request
                    if ( userEmailElement && userNameElement ) {
                        userName = userNameElement.value;
                        if ( ! userName ) {
                            userNameElement.style.borderColor = 'red';
                            userNameElement.focus();
                            userNameElement.addEventListener('input', function() {
                                this.style.borderColor = '';
                                document.querySelector(`label[for="${userNameElement.id}"]`).style.color = ''
                            });
                            document.querySelector(`label[for="${userNameElement.id}"]`).style.color = 'red'
                            return;
                        }
                    }

                    // This is the login request
                    if ( userEmailElement && userPasswordElement && ! userNameElement ) {
                        userPassword = userPasswordElement.value;
                        if ( ! userPassword ) {
                            userPasswordElement.style.borderColor = 'red';
                            userPasswordElement.focus();
                            userPasswordElement.addEventListener('input', function() {
                                this.style.borderColor = '';
                                document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = ''
                            });
                            document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = 'red'
                            return;
                        }
                    }

                }

                // If it is the login request
                const userEmailElement = document.getElementById('doboard_task_widget-user_email');
                userEmail = userEmailElement.value;

                // Make the submit button disable with spinner
                const submitButton = document.getElementById('doboard_task_widget-submit_button');
                const submitButtonText = submitButton.innerText;
                this.isSubmittingTask = true;
                submitButton.disabled = true;
                submitButton.innerText = ksesFilter('Creating spot...');

                const techDataPromise = spotfixCollectTechData(this.getTechDataOptions()).catch((techErr) => {
                    console.error('SpotFix: Failed to collect technical data:', techErr);
                    return null;
                });

                try {
                    const taskMetaData = {
                        ...(this.selectedData || {}),
                        pageURL: this.selectedData?.pageURL || window.location.href,
                    };
                    let taskDetails = {
                        taskTitle: taskTitle,
                        taskDescription: taskDescription,
                        //typeSend: typeSend,
                        selectedData: this.selectedData,
                        projectToken: this.params.projectToken,
                        projectId: this.params.projectId,
                        accountId: this.params.accountId,
                        has_files: this.fileUploader.hasFiles(),
                        task_type: this.new_task_type,
                        taskMeta: JSON.stringify(taskMetaData),
                        techDataHtml: spotfixFormatTechData(await techDataPromise),
                    };

                    if ( userEmail ) {
                        taskDetails.userEmail = userEmail
                    }
                    if ( userName ) {
                        taskDetails.userName = userName
                    }
                    if ( userPassword ) {
                        taskDetails.userPassword = userPassword
                    } else {
                        taskDetails.userPassword = document?.getElementById('doboard_task_widget-user_password')?.value
                    }

                    // Save pending task in LS
                    spotfixStorage.setItem('spotfix_pending_task', JSON.stringify({
                        ...taskMetaData,
                        description: taskDescription,
                        techDataHtml: taskDetails.techDataHtml,
                    }));

                    let submitTaskResult;
                    try {
                        submitTaskResult = await this.submitTask(taskDetails);
                    } catch (error) {
                        submitButton.innerText = submitButtonText;
                        this.registrationShowMessage(error.message);
                        return;
                    }

                    if (this.fileUploader?.hasFiles() && submitTaskResult?.initialComment?.commentId) {
                        const sessionId = spotfixStorage.getItem('spotfix_session_id');
                        try {
                            const attachmentsSendResult = await this.fileUploader.sendAttachmentsForComment(
                                this.params,
                                sessionId,
                                submitTaskResult.initialComment.commentId
                            );

                            if (!attachmentsSendResult.success) {
                                console.error(attachmentsSendResult);
                            }
                        } catch (uploadErr) {
                            console.error(uploadErr);
                        }
                    }

                    if ( submitTaskResult.needToLogin ) {
                        // @ToDo Do not know what to de here: throw an error or pass log message?
                        return;
                    }

                    spotfixStorage.removeItem('spotfix_pending_task');

                    if ( submitTaskResult.isPublic !== undefined ) {
                        this.selectedData.isPublic = submitTaskResult.isPublic
                    }

                    try {
                        // refersh tasks list after creation
                        this.allTasksData = await getAllTasks(this.params, this.nonRequesting);
                        // save updates
                        storageSaveTasksUpdateData(this.allTasksData);
                    } catch (tasksErr) {
                        console.error(tasksErr);
                    }

                    this.selectedData = {};
                    this.selectedText = '';
                    this.descriptionText = '';
                    this.techDataState = null;
                    spotfixStorage.removeItem('spotfix-title-ls');
                    spotfixStorage.removeItem('spotfix-description-ls');
                    await this.createWidgetElement('all_issues');
                    storageSetWidgetIsClosed(false);
                    hideContainersSpinner(false);
                } catch (error) {
                    submitButton.innerText = submitButtonText;
                    throw error;
                } finally {
                    this.isSubmittingTask = false;
                    submitButton.style.cursor = 'pointer';
                    this.updateCreateTaskSubmitState(this.getCreateTaskDescription(taskDescription));
                }
            });
        }
    }

    getTechDataOptions() {
        const isChecked = (id) => !!document.getElementById(id)?.checked;
        if (!isChecked('doboard_task_widget-tech_data-enabled')) {
            return {device: false, jsErrors: false, networkErrors: false};
        }
        return {
            device: isChecked('doboard_task_widget-tech_data-device'),
            jsErrors: isChecked('doboard_task_widget-tech_data-js_errors'),
            networkErrors: isChecked('doboard_task_widget-tech_data-network_errors'),
        };
    }

    bindTechDataEvents() {
        const container = document.getElementById('doboard_task_widget-tech_data');
        const chevron = document.getElementById('doboard_task_widget-tech_data-chevron');
        const enabled = document.getElementById('doboard_task_widget-tech_data-enabled');
        if (!container || !chevron || !enabled) {
            return;
        }
        const subOptions = container.querySelectorAll('.doboard_task_widget-tech_data-sub');

        // The form is rebuilt (e.g. after signing in), so the reporter's choices for the current draft
        // are kept on the widget instance and restored instead of being reset to the defaults.
        const state = this.techDataState || {enabled: true, options: {}};
        this.techDataState = state;
        enabled.checked = state.enabled;
        subOptions.forEach((checkbox) => {
            checkbox.checked = state.options[checkbox.id] !== false;
            checkbox.disabled = !state.enabled;
            checkbox.addEventListener('change', () => {
                state.options[checkbox.id] = checkbox.checked;
            });
        });
        container.classList.remove('expanded');
        chevron.title = 'Choose technical data';
        chevron.tabIndex = 0;
        chevron.setAttribute('role', 'button');
        chevron.setAttribute('aria-expanded', 'false');

        const toggle = () => {
            const expanded = !container.classList.contains('expanded');
            container.classList.toggle('expanded', expanded);
            chevron.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        };
        chevron.addEventListener('click', toggle);
        chevron.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggle();
            }
        });

        enabled.addEventListener('change', () => {
            state.enabled = enabled.checked;
            subOptions.forEach((checkbox) => {
                checkbox.disabled = !enabled.checked;
            });
        });
    }

    getCreateTaskDescription(fallback) {
        const editor = window.DescriptionEditorIframe;
        if (editor?.iframe && editor.editorReady) {
            return editor.getContent();
        }
        return fallback || '';
    }


    updateCreateTaskSubmitState(description) {
        const submitButton = document.getElementById('doboard_task_widget-submit_button');
        const isValid = spotFixIsDescriptionValid(description);

        if (submitButton) {
            submitButton.disabled = !isValid || !!this.isSubmittingTask;
            submitButton.classList.toggle('doboard_task_widget-submit_button-invalid', !isValid);
            if (isValid) {
                submitButton.removeAttribute('title');
            } else {
                submitButton.title = SPOTFIX_EMPTY_DESCRIPTION_ERROR;
            }
        }

        return isValid;
    }

    resetLoginForm() {
        const loginContainer = document.querySelector('.doboard_task_widget-input-container-login');
        const phantomContainer = document.querySelector('.doboard_task_widget-input-container-phantom');
        const submitButton = document.getElementById('doboard_task_widget-submit_button');

        if (loginContainer) {
            loginContainer.classList.add('doboard_task_widget-hidden');
        }
        if (phantomContainer) {
            phantomContainer.classList.remove('doboard_task_widget-hidden');
        }
        if (submitButton) {
            submitButton.closest('.doboard_task_widget-field').classList.remove('doboard_task_widget-hidden');
        }
    }
    bindShowLoginFormEvents() {
        const showLoginButton = document.getElementById('doboard_task_widget-show_login_form');
        const showPhantomLoginButton = document.getElementById('doboard_task_widget-on_phantom_login_page');
        const forgotPasswordButton = document.getElementById('doboard_task_widget-forgot_password');
        const forgotPasswordButtonBlack = document.getElementById('doboard_task_widget-forgot_password-black');
        const loginButton = document.getElementById('doboard_task_widget-login_button');
        const restorePasswordButton = document.getElementById('doboard_task_widget-restore_password_button');
        const signupContainer = document.querySelector('.doboard_task_widget-auth-inputs-container');

        if (showLoginButton) {

            showLoginButton.addEventListener('click', async () => {
                const loginContainer = document.querySelector('.doboard_task_widget-input-container-login');
                const phantomContainer = document.querySelector('.doboard_task_widget-input-container-phantom');

                const submitButton = document.getElementById('doboard_task_widget-submit_button');

                if (signupContainer) {
                    signupContainer.style.display = loginContainer?.classList?.contains('doboard_task_widget-hidden')
                    ? 'none'
                    : 'block'
                }

                if (loginContainer) {
                    loginContainer.classList.toggle('doboard_task_widget-hidden');
                    if (submitButton) {
                        if (loginContainer.classList.contains('doboard_task_widget-hidden')) {
                            submitButton.closest('.doboard_task_widget-field').classList.remove('doboard_task_widget-hidden');
                        } else {
                            submitButton.closest('.doboard_task_widget-field').classList.add('doboard_task_widget-hidden');
                        }
                    }

                }
                if (phantomContainer) {
                    phantomContainer.classList.toggle('doboard_task_widget-hidden');
                }
            })
        }
        if (showPhantomLoginButton) {
            showPhantomLoginButton.addEventListener('click', async () => {
                const loginContainer = document.querySelector('.doboard_task_widget-input-container-login');
                const phantomContainer = document.querySelector('.doboard_task_widget-input-container-phantom');
                const submitButton = document.getElementById('doboard_task_widget-submit_button');
                if (signupContainer) {
                    signupContainer.style.display = loginContainer?.classList?.contains('doboard_task_widget-hidden')
                        ? 'none'
                        : 'block'
                }
                if (loginContainer) {
                    loginContainer.classList.toggle('doboard_task_widget-hidden');
                    if (submitButton) {
                        if (loginContainer.classList.contains('doboard_task_widget-hidden')) {
                            submitButton.closest('.doboard_task_widget-field').classList.remove('doboard_task_widget-hidden');
                        } else {
                            submitButton.closest('.doboard_task_widget-field').classList.add('doboard_task_widget-hidden');
                        }
                    }
                }
                if (phantomContainer) {
                    phantomContainer.classList.toggle('doboard_task_widget-hidden');
                }
            })
        }
        if (forgotPasswordButton) {
            forgotPasswordButton.addEventListener('click', async () => {
                const forgotPasswordForm = document.getElementById('doboard_task_widget-container-login-forgot-password-form');
                const loginContainer = document.getElementById('doboard_task_widget-input-container-login');

                if (forgotPasswordForm) {
                    forgotPasswordForm.classList.remove('doboard_task_widget-hidden');
                }
                if (loginContainer) {
                    loginContainer.classList.add('doboard_task_widget-hidden');
                }
            })

            forgotPasswordButtonBlack.addEventListener('click', async () => {
                const forgotPasswordForm = document.getElementById('doboard_task_widget-container-login-forgot-password-form');
                const loginContainer = document.getElementById('doboard_task_widget-input-container-login');
                const submitButton = document.getElementById('doboard_task_widget-submit_button');

                if (forgotPasswordForm) {
                    forgotPasswordForm.classList.add('doboard_task_widget-hidden');
                }
                if (loginContainer) {
                    loginContainer.classList.remove('doboard_task_widget-hidden');
                    if (submitButton) {
                        submitButton.closest('.doboard_task_widget-field').classList.add('doboard_task_widget-hidden');
                    }
                }
            })
        }
        const forgotPasswordButtonMenu = document.querySelector('.doboard_task_widget-input-container-login-menu #doboard_task_widget-forgot_password');
        if (forgotPasswordButtonMenu) {
            forgotPasswordButtonMenu.addEventListener('click', async () => {
                const forgotPasswordForm = document.getElementById('doboard_task_widget-container-login-forgot-password-form');
                const loginContainer = document.querySelector('.doboard_task_widget-input-container-login-menu');

                if (forgotPasswordForm) {
                    forgotPasswordForm.classList.remove('doboard_task_widget-hidden');
                }
                if (loginContainer) {
                    loginContainer.classList.add('doboard_task_widget-hidden');
                }
            });
        }
        const forgotPasswordButtonBlackMenu = document.querySelector('.doboard_task_widget-input-container-login-menu ~ #doboard_task_widget-container-login-forgot-password-form #doboard_task_widget-forgot_password-black');
        if (forgotPasswordButtonBlackMenu) {
            forgotPasswordButtonBlackMenu.addEventListener('click', async () => {
                const forgotPasswordForm = document.getElementById('doboard_task_widget-container-login-forgot-password-form');
                const loginContainer = document.querySelector('.doboard_task_widget-input-container-login-menu');

                if (forgotPasswordForm) {
                    forgotPasswordForm.classList.add('doboard_task_widget-hidden');
                }
                if (loginContainer) {
                    loginContainer.classList.remove('doboard_task_widget-hidden');
                }
            });
        }
        if (loginButton) {
            loginButton.addEventListener('click', async () => {
                const userEmailElement = document.getElementById('doboard_task_widget-login_email');
                const userPasswordElement = document.getElementById('doboard_task_widget-login_password');
                document.querySelector('.doboard_task_widget-login-is-invalid').classList.add('doboard_task_widget-hidden');

                const userEmail = userEmailElement.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!userEmail) {
                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();
                    userEmailElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                } else if (!emailRegex.test(userEmail)) {
                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();
                    userEmailElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                }

                const userPassword = userPasswordElement.value;
                if (!userPassword) {
                    userPasswordElement.style.borderColor = 'red';
                    userPasswordElement.focus();
                    userPasswordElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = 'red'
                    return;
                } else if (userPassword.length < 6) {
                    userPasswordElement.style.borderColor = 'red';
                    userPasswordElement.focus();
                    userPasswordElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userPasswordElement.id}"]`).style.color = 'red'
                    return;
                }

                try {
                    await loginUser({
                        userEmail: userEmail,
                        userPassword: userPassword
                    })(this.registrationShowMessage);
                    this.setUserMenuData();

                    const submitButton = document.getElementById('doboard_task_widget-submit_button');
                    if (submitButton) {
                        submitButton.closest('.doboard_task_widget-field').classList.remove('doboard_task_widget-hidden');
                    }

                    await this.createWidgetElement('create_issue');

                } catch (error) {
                    document.querySelector('.doboard_task_widget-login-is-invalid').classList.remove('doboard_task_widget-hidden');
                }
                const sessionIdExists = !!spotfixStorage.getItem('spotfix_session_id');
                const email = getSpotfixEmail();
                if (sessionIdExists && email && !email.includes('spotfix_')) {
                    const loginEl= document.querySelector('.doboard_task_widget-login');
                    loginEl?.classList?.add('doboard_task_widget-hidden');
                } else {
                    document.querySelector('.doboard_task_widget-login-is-invalid').classList.remove('doboard_task_widget-hidden');
                }
            })
        }
        const passwordToggle = document.getElementById('doboard_task_widget-password-toggle');
        const passwordInput = document.getElementById('doboard_task_widget-login_password');

        if (passwordToggle && passwordInput) {
            passwordToggle.addEventListener('click', function() {
                const isPassword = passwordInput.type === 'password';
                passwordInput.type = isPassword ? 'text' : 'password';
                this.classList.toggle('doboard_task_widget-bottom-eye-off-icon');
                this.classList.toggle('doboard_task_widget-bottom-eye-icon');
            });
        }
        if (restorePasswordButton) {
            restorePasswordButton.addEventListener('click', async () => {
                const userEmailElement = document.getElementById('doboard_task_widget-forgot_password_email');
                const userEmail = userEmailElement.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!userEmail) {
                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();
                    userEmailElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                } else if (!emailRegex.test(userEmail)) {

                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();

                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                }

                try {
                    await forgotPassword(userEmail)(this.registrationShowMessage);
                } catch (error) {
                    this.registrationShowMessage(error.message, 'error');
                }
            })
        }

        const registerOnlyButton = document.getElementById('doboard_task_widget-register_only_button');
        if (registerOnlyButton) {
            registerOnlyButton.addEventListener('click', async () => {
                const userNameElement = document.getElementById('doboard_task_widget-user_name');
                const userEmailElement = document.getElementById('doboard_task_widget-user_email');

                const userName = userNameElement?.value?.trim();
                const userEmail = userEmailElement?.value?.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!userName) {
                    userNameElement.style.borderColor = 'red';
                    userNameElement.focus();
                    userNameElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userNameElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userNameElement.id}"]`).style.color = 'red'
                    return;
                }

                // Validate email
                if (!userEmail) {
                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();
                    userEmailElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                } else if (!emailRegex.test(userEmail)) {
                    userEmailElement.style.borderColor = 'red';
                    userEmailElement.focus();
                    userEmailElement.addEventListener('input', function() {
                        this.style.borderColor = '';
                        document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = ''
                    });
                    document.querySelector(`label[for="${userEmailElement.id}"]`).style.color = 'red'
                    return;
                }

                registerOnlyButton.disabled = true;
                registerOnlyButton.innerText = 'Signing up...';

                try {
                    const taskDetails = {
                        userName: userName,
                        userEmail: userEmail,
                        projectToken: this.params.projectToken,
                        accountId: this.params.accountId,
                    };

                    const response = await registerUser(taskDetails)(this.registrationShowMessage);

                    if (response && response.accountExists) {
                        const loginContainer = document.getElementById('doboard_task_widget-input-container-login');
                        const phantomContainer = document.querySelector('.doboard_task_widget-input-container-phantom');
                        const loginEmailElement = document.getElementById('doboard_task_widget-login_email');

                        if (phantomContainer) {
                            phantomContainer.classList.add('doboard_task_widget-hidden');
                        }
                        if (loginContainer) {
                            loginContainer.classList.remove('doboard_task_widget-hidden');
                        }
                        if (loginEmailElement && userEmail) {
                            loginEmailElement.value = userEmail;
                            loginEmailElement.classList.add('has-value');
                        }
                        registerOnlyButton.classList.add('doboard_task_widget-hidden');

                        this.registrationShowMessage('Account already exists. Please login with your password.', 'notice');
                    } else if (spotfixStorage.getItem('spotfix_session_id')) {
                        // Redraw widget after successful registration
                        await this.createWidgetElement('create_issue');
                    }
                } catch (error) {
                    this.registrationShowMessage(error.message, 'error');
                }

                registerOnlyButton.disabled = false;
                registerOnlyButton.innerText = 'Sign up';
            });
        }
    }

    /**
     * Create widget element
     * @return {HTMLElement} widget element
     */
    async createWidgetElement(type, nonRequesting = false, showOnlyCurrentPage = false) {
        const widgetContainer = document.querySelector('.doboard_task_widget') ? document.querySelector('.doboard_task_widget') : document.createElement('div');
        widgetContainer.className = 'doboard_task_widget';

        if(!nonRequesting) {
            widgetContainer.innerHTML = ksesFilter('');
        }
        widgetContainer.removeAttribute('style');

        let templateName = '';
        let tasksFullDetails;

        let templateVariables = {};

        const config = window.SpotfixWidgetConfig;
        const savedVerticalPosition = spotfixStorage.getItem('doboardWidgetPosBottom');
        const savedHorizontalPosition = spotfixStorage.getItem('horizontalPosition');
        const horizontalPosition = savedHorizontalPosition === 'left' || savedHorizontalPosition === 'right'
        ? savedHorizontalPosition
        : config?.horizontalPosition;

        if (horizontalPosition === 'left') {
            widgetContainer.style.left = '15px';
            widgetContainer.classList.add('left_mobile');
        } else {
            widgetContainer.style.right = '50px';
            widgetContainer.classList.remove('left_mobile');
        }

        switch (type) {
        case 'create_issue':
            templateName = 'create_issue';
            this.type_name = templateName;
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            templateVariables = {
                selectedText: this.selectedText || spotfixStorage.getItem('spotfix-title-ls') || '',
                currentDomain: document.location.hostname || '',
                descriptionText: this.descriptionText || spotfixStorage.getItem('spotfix-description-ls') || '',
                buttonCloseScreen: SpotFixSVGLoader.getAsDataURI('buttonCloseScreen'),
                iconMaximize: +spotfixStorage.getItem('maximize')
                    ? SpotFixSVGLoader.getAsDataURI('iconMinimize')
                    : SpotFixSVGLoader.getAsDataURI('iconMaximize'),
                iconPublic: SpotFixSVGLoader.getAsDataURI('iconPublic'),
                iconEllipsesMore: SpotFixSVGLoader.getAsDataURI('iconEllipsesMore'),
                iconListMinimalistic: SpotFixSVGLoader.getAsDataURI('iconListMinimalistic'),
                ...this.srcVariables
            };

            const userId = spotfixStorage.getItem('spotfix_user_id') || 0;
            templateVariables.userAvatarLoginBlock = SpotFixSVGLoader.getAsDataURI('iconGuestAvatarDark') || '';
            templateVariables.userNameLoginBlock = 'Guest';
            if(userId) {
                const usersList = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
                const user = usersList.find(user => +user?.user_id === +userId)
                templateVariables.userAvatarLoginBlock = user?.avatar?.s || SpotFixSVGLoader.getAsDataURI('iconGuestAvatarDark') || '';
                templateVariables.userNameLoginBlock = user?.name || user?.email || 'Guest';
            }

            storageGetUserIsDefined() && storageSetWidgetIsClosed(false);
            break;
        case 'wrap':
            if (storageGetWidgetIsClosed()) {
                return;
            }
            templateName = 'wrap';
            this.type_name = templateName;
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            templateVariables = {position: savedVerticalPosition && /^\d+px$/.test(savedVerticalPosition)
                    ? savedVerticalPosition : !Number.isNaN(Number(config?.verticalPosition))
                    ? `${Number(config?.verticalPosition)}vh` : '0vh', ...this.srcVariables};
            break;
        case 'wrap_review':
            templateName = 'wrap_review';
            this.type_name = templateName;
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            templateVariables = {
                iconList: SpotFixSVGLoader.getAsDataURI('iconList'),
                position: savedVerticalPosition && /^\d+px$/.test(savedVerticalPosition)
                    ? savedVerticalPosition : !Number.isNaN(Number(config?.verticalPosition))
                    ? `${Number(config?.verticalPosition)}vh` : '0vh', ...this.srcVariables};
            break;
        case 'all_issues':
            templateName = 'all_issues';
            this.type_name = templateName;
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            this.srcVariables.userAvatar = SpotFixSVGLoader.getAsDataURI('iconGuestAvatarDark');
            const userIdAI = spotfixStorage.getItem('spotfix_user_id') || 0;
            if(userIdAI) {
                const usersList = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
                this.srcVariables.userAvatar = usersList.find(user => +user?.user_id === +userIdAI)?.avatar?.s || SpotFixSVGLoader.getAsDataURI('iconGuestAvatarDark') || '';
            }
            templateVariables = {...this.srcVariables};
            break;
        case 'user_menu':
            templateName = 'user_menu';
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            const userMenuVersion = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            templateVariables = {
                spotfixVersion: userMenuVersion ? 'Spotfix version ' + userMenuVersion + '.' : '',
                avatar: SpotFixSVGLoader.getAsDataURI('iconAvatar'),
                iconEye: SpotFixSVGLoader.getAsDataURI('iconEye'),
                iconDoor: SpotFixSVGLoader.getAsDataURI('iconDoor'),
                chevronBackDark: SpotFixSVGLoader.getAsDataURI('chevronBackDark'),
                buttonCloseScreen: SpotFixSVGLoader.getAsDataURI('buttonCloseScreen'),
                userName: 'Guest',
                email: getSpotfixEmail() || '',
                ...this.srcVariables};
            break;
        case 'spot_menu':
            templateName = 'spot_menu';
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            const spotMenuVersion = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            templateVariables = {
                spotfixVersion: spotMenuVersion ? 'Spotfix version ' + spotMenuVersion + '.' : '',
                chevronBackDark: SpotFixSVGLoader.getAsDataURI('chevronBackDark'),
                buttonCloseScreen: SpotFixSVGLoader.getAsDataURI('buttonCloseScreen'),
                avatar: SpotFixSVGLoader.getAsDataURI('iconAvatar'),
                taskName: '',
                viewersCount: '',
                viewers: '',
                ...this.srcVariables};
            break;
        case 'concrete_issue':
            templateName = 'concrete_issue';
            this.type_name = templateName;
            this.socket_type_name = templateName;
            this.nonRequesting = nonRequesting;
            // Update the number of tasks
            this.savedIssuesQuantityAll = Array.isArray(this.allTasksData) ? this.allTasksData.length : 0;
            // Calculate the number of issues on the current page
            this.savedIssuesQuantityOnPage = Array.isArray(this.allTasksData)
                ? this.allTasksData.filter(task => {
                    try {
                        const meta = task.taskMeta ? JSON.parse(task.taskMeta) : {};
                        return meta.pageURL === window.location.href;
                    } catch (e) { return false; }
                }).length
                : 0;

            templateVariables = {
                issueTitle: '...',
                issueComments: [],
                issuesCounter: getIssuesCounterString(this.savedIssuesQuantityOnPage, this.savedIssuesQuantityAll),
                userAvatar: SpotFixSVGLoader.getAsDataURI('iconGuestAvatarDark'),
                ...this.srcVariables,
            };
            break;
        default:
            break;
        }
        if(!nonRequesting) {
            widgetContainer.innerHTML = this.loadTemplate(templateName, templateVariables);
            document.body.appendChild(widgetContainer);
            spotFixWidgetContainer = widgetContainer;

            // remove highlights before any screen called
            spotFixRemoveHighlights();
        }
        const container = document.querySelector('.doboard_task_widget-container');
        switch (type) {
        case 'create_issue':
            if(!nonRequesting) {
                document.getElementById('spotfix-widget-create-task-visibility').checked = this.new_task_type === 'PUBLIC';

                if (container && +spotfixStorage.getItem('maximize')) {
                    container.classList.add('doboard_task_widget-container-maximize');
                } else if (container) {
                    container.classList.remove('doboard_task_widget-container-maximize');
                }
                // highlight selected item during task creation
                const selection = window.getSelection();
                const sessionIdExists = !!spotfixStorage.getItem('spotfix_session_id');
                const email = getSpotfixEmail();

                if (sessionIdExists && email && !email.includes('spotfix_')) {
                    document.querySelector('.doboard_task_widget-login').classList.add('hidden');
                }

                if(!nonRequesting) {
                    const goToListButton = document.getElementById('openTasksList');
                    if (goToListButton) {
                        goToListButton.addEventListener('click', () => {
                            if (this.type_name !== 'all_issues') this.createWidgetElement('all_issues');
                        });
                    }
                }

                const loggedUserNameBlock = document.querySelector('.doboard_task_widget-logged-user-name');
                if(loggedUserNameBlock) {
                    if(spotfixStorage.getItem('spotfix_session_id') && !(spotfixStorage.getItem('spotfix_email')?.includes('spotfix_'))) {
                        loggedUserNameBlock.style.display = 'flex';
                    } else loggedUserNameBlock.style.display = 'none';
                }

                const requireFullRegistration = spotfixStorage.getItem('spotfix_require_full_registration') === '1';
                const titleContainer = document.getElementById('doboard_task_widget-title')?.closest('.doboard_task_widget-input-container');
                const descriptionContainer = document.getElementById('doboard_task_widget-description-container');
                const requireFullRegistrationMessage = document.getElementById('doboard_task_widget-require_full_registration');
                const submitButtonContainer = document.getElementById('doboard_task_widget-submit_button')?.closest('.doboard_task_widget-field');
                const visibilityToggle = document.querySelector('.doboard_task_widget-visibility-toggle');

                const registerOnlyButton = document.getElementById('doboard_task_widget-register_only_button');

                if (requireFullRegistration && !sessionIdExists) {
                    if (titleContainer) titleContainer.style.display = '';
                    if (descriptionContainer) descriptionContainer.style.display = '';
                    if (submitButtonContainer) submitButtonContainer.style.display = 'none';
                    if (visibilityToggle) visibilityToggle.style.display = 'none';
                    if (requireFullRegistrationMessage) requireFullRegistrationMessage.classList.remove('doboard_task_widget-hidden');
                    const loginSection = document.querySelector('.doboard_task_widget-login');
                    if (loginSection) loginSection.classList.add('active');
                    // Hide login accordion icon when require_full_registration
                    const loginIcon = document.querySelector('.doboard_task_widget-login-icon');
                    if (loginIcon) loginIcon.classList.add('doboard_task_widget-login-icon-hidden');
                    // Show register only button
                    if (registerOnlyButton) registerOnlyButton.classList.remove('doboard_task_widget-hidden');
                } else {
                    if (titleContainer) titleContainer.style.display = '';
                    if (descriptionContainer) descriptionContainer.style.display = '';
                    if (submitButtonContainer) submitButtonContainer.style.display = '';
                    if (visibilityToggle) visibilityToggle.style.display = '';
                    if (requireFullRegistrationMessage) requireFullRegistrationMessage.classList.add('doboard_task_widget-hidden');
                    // Show login accordion icon when not require_full_registration
                    const loginIcon = document.querySelector('.doboard_task_widget-login-icon');
                    if (loginIcon) loginIcon.classList.remove('doboard_task_widget-login-icon-hidden');
                    // Hide register only button
                    if (registerOnlyButton) registerOnlyButton.classList.add('doboard_task_widget-hidden');
                }

                if (
                    selection.type === 'Range'
                ) {
                    const selectedData = spotFixGetSelectedData(selection);
                    if (selectedData) {
                        spotFixScrollToNodePath(selectedData.nodePath);
                        this.positionWidgetContainer();
                    }
                }
                // bind creation events
                this.bindCreateTaskEvents(this);
                this.bindTechDataEvents();
                this.bindShowLoginFormEvents();

                this.fileUploader = new FileUploader(this?.escapeHtml);
                if (this?.fileUploader) {
                    try {
                        this.fileUploader.init();
                    } catch (error) {
                        console.warn('File uploader init error:', error.message);
                    }
                }

                if (!this?.nonRequesting && this?.fileUploader?.makeScreenshot && typeof this?.fileUploader?.makeScreenshot === 'function') {

                    setTimeout(() => {
                        this.fileUploader.makeScreenshot(false).catch((screenshotError) => {
                            console.error('SpotFix: Failed to capture automatic screenshot on open:', screenshotError);
                        });
                    }, 300);

                }

                const savedDescription = spotfixStorage.getItem('spotfix-description-ls') || '';
                const fileUploaderDesc = this.fileUploader;
                const updateSubmitState = (content) => this.updateCreateTaskSubmitState(content);

                updateSubmitState(savedDescription);


                if (window.DescriptionEditorIframe.iframe && !this.nonRequesting) {
                    window.DescriptionEditorIframe.remove();
                }

                if (!this.nonRequesting) {
                    // Create description editor iframe
                    window.DescriptionEditorIframe.create({
                        savedContent: savedDescription,
                        onChange: function(content) {
                            spotfixStorage.setItem('spotfix-description-ls', content);
                            updateSubmitState(content);
                        },
                        onInput: updateSubmitState,
                        handlers: {
                            onAttachmentClick: function() {
                                fileUploaderDesc?.fileInput?.click();
                            },
                            onScreenshotClick: function() {
                                fileUploaderDesc?.makeScreenshot();
                            },
                        },
                    }).catch(function(error) {
                        console.error('Failed to create description editor:', error);
                    });
                }

                const spotfix_license_status = spotfixStorage.getItem('spotfix_license_status');
                if(spotfix_license_status && spotfix_license_status !== "ACTIVE") {
                    this.registrationShowMessage('Your license has expired. Please renew it under the organization owner\'s account by navigating to Profile Picture → Company settings', 'error', true);
                    document.querySelector('.doboard_task_widget-visibility-toggle').style.display = 'none';
                    document.querySelector('.doboard_task_widget-logged-user-name').style.display = 'none';
                    document.querySelector('.doboard_task_widget-login').style.display = 'none';
                    document.getElementById('doboard_task_widget-submit_button').style.display = 'none';
                    const description = document.getElementById('doboard_task_widget-description-container');
                    if (description) {
                        description.style.pointerEvents = 'none';
                        description.style.opacity = '0.6';
                    }
                }
            }
            break;
        case 'wrap':
            const wrap = document.querySelector('.doboard_task_widget-wrap');
            if(!nonRequesting && wrap) {
                wrap?.addEventListener('click', async (e) => {
                    if (window.getSelection()?.type === 'Range' && this.selectedData) {
                        spotFixOpenWidget(this.selectedData, 'wrap_review');
                    } else {
                        const widgetElementClasses = e.currentTarget.classList;
                        if (widgetElementClasses && !widgetElementClasses.contains('hidden')) {
                            if (this.type_name !== 'all_issues') await this.createWidgetElement('all_issues');
                        }
                    }
                });
            };
            hideContainersSpinner(false);
            if (wrap && horizontalPosition === 'left') {
                wrap.style.borderTopRightRadius = '4px';
                wrap.style.borderBottomRightRadius = '4px';
            }
            this.getTaskCount().catch((error) => console.error('SpotFix task count error:', error));
            break;
        case 'wrap_review':
            const wrapReview = document.querySelector('#doboard_task_widget_button');
            if(!nonRequesting) {
                wrapReview.addEventListener('click', (e) => {
                    clearTimeout(this.timerToOpenWrap);
                    spotFixOpenWidget(this.selectedData, 'create_issue');
                });
                if (horizontalPosition === 'left') {
                    wrapReview.style.right = '-145px';
                    wrapReview.style.borderTopRightRadius = '4px';
                    wrapReview.style.borderBottomRightRadius = '4px';
                }
                const wrapGoToListButton = document.getElementById('doboard_task_widget_goToListButton');
                if (wrapGoToListButton) {
                    wrapGoToListButton.addEventListener('click', (e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        clearTimeout(this.timerToOpenWrap);
                        if (this.type_name !== 'all_issues') this.createWidgetElement('all_issues');
                    });
                }
            }

            const spotfixWrapedWidget = document.querySelector('.wrap_review');
            if (spotfixWrapedWidget) {
                spotfixWrapedWidget.addEventListener('mouseenter', () => {
                    clearTimeout(this.timerToOpenWrap);
                });
            }
            break;
        case 'all_issues':
            if (this.nonRequesting) {
                hideContainersSpinner();
            } else {
                changeSize(container);
            }
            spotFixRemoveHighlights();

            const nowAI = Date.now();
            const currentSessionIdAI = spotfixStorage.getItem('spotfix_session_id') || '';
            const isSessionStateValidAI = (this.cachedSessionIdAI === currentSessionIdAI);
            const isCacheValid = this.htmlCacheTimestamp && (nowAI - this.htmlCacheTimestamp < 60000) && isSessionStateValidAI;

            if (isCacheValid && this.cachedHTML && !this.nonRequesting) {
                const issuesContainer = document.querySelector(".doboard_task_widget-all_issues-container");
                if (issuesContainer) {
                    issuesContainer.innerHTML = this.cachedHTML;
                }

                const headerSpan = document.querySelector('.doboard_task_widget-header span');
                if (headerSpan) {
                    headerSpan.innerHTML = ksesFilter('All spots ' + getIssuesCounterString(this.savedIssuesQuantityOnPage, this.savedIssuesQuantityAll));
                }

                const finishedSpotsListHeader = document.getElementById('finishedTasksHeader');
                if (finishedSpotsListHeader?.classList?.contains('expanded')) {
                    spotFixHighlightElements(this.cachedSpotsToBeHighlighted, this);
                } else {
                    spotFixHighlightElements(this.cachedSpotsToBeHighlighted.filter(item => !item.isFixed), this);
                }

                const finishedHeader = document.getElementById('finishedTasksHeader');
                const finishedContainer = document.getElementById('finishedTasksContainer');
                if (finishedHeader && finishedContainer) {
                    finishedHeader.onclick = () => {
                        finishedContainer.classList.toggle('expanded');
                        finishedHeader.classList.toggle('expanded');

                        if (finishedContainer.classList.contains('expanded')) {
                            spotFixHighlightElements(this.cachedSpotsToBeHighlighted, this);
                        } else {
                            spotFixRemoveHighlights();
                            spotFixHighlightElements(this.cachedSpotsToBeHighlighted.filter(item => !item.isFixed), this);
                        }

                        setTimeout(() => {
                            if (finishedContainer.classList.contains('expanded') && finishedContainer.children.length > 0) {
                                const targetIndex = Math.min(2, finishedContainer.children.length - 1);
                                finishedContainer.children[targetIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                            }
                        }, 350);
                    };
                }

                this.bindIssuesClick();
                hideContainersSpinner(false);
                break;
            }
            // If there is no cache or it has expired, fetch fresh data.
            let issuesQuantityOnPage = 0;
            const sessionId = spotfixStorage.getItem('spotfix_session_id');


            const notificationsRequest = this.nonRequesting ? [] : getNotificationsDoboard(
                this.params.projectToken, sessionId, this.params.accountId, this.params.projectId,
            ).catch((err) => {
                console.error('notification_get error:', err);
                return [];
            });
            const [notifications, allTasksData] = await Promise.all([
                notificationsRequest,
                getAllTasks(this.params, this.nonRequesting),
            ]);
            let activeTasks = [];
            let finishedTasks = [];

            this.allTasksData = allTasksData;

            const tasks = this.allTasksData?.length ? this.allTasksData.filter(item => item.task_type !== 'PRIVATE') : [];
            tasksFullDetails = await getTasksFullDetails(this.params, tasks, this.currentActiveTaskId, this.nonRequesting);

            let spotsToBeHighlighted = [];
            if (tasks.length > 0) {
                const currentURL = window.location.href;
                const sortedTasks = tasks.sort((a, b) => {
                    const aIsHere = JSON.parse(a.taskMeta)?.pageURL === currentURL ? 1 : 0;
                    const bIsHere = JSON.parse(b.taskMeta)?.pageURL === currentURL ? 1 : 0;
                    return bIsHere - aIsHere;
                });

                activeTasks = sortedTasks.filter(task => task.taskStatus !== 'DONE');
                finishedTasks = sortedTasks
                    .filter(task => task.taskStatus === 'DONE')
                    .sort((a, b) => new Date(b.taskLastUpdate) - new Date(a.taskLastUpdate));

                const container = document.querySelector(".doboard_task_widget-all_issues-container");
                if (container) {
                    container.innerHTML = `<div class="doboard_task_widget-all_issues-container-active" style="flex-grow: 1"></div>
<div class="doboard_task_widget_tasks_list" style="min-height: 32px; max-height: 32px">
    <span>doBoard / SpotFix</span>
</div>`;
                }

                const generateTaskHtml = (elTask, isFinishedGroup) => {
                    const taskId = elTask.taskId;
                    const taskTitle = elTask.taskTitle;
                    const taskMetaString = elTask.taskMeta;
                    let taskData = null;

                    if (taskMetaString) {
                        try {
                            taskData = JSON.parse(taskMetaString);
                            taskData.isFixed = elTask.taskStatus === 'DONE';
                            taskData.taskId = elTask.taskId;
                        } catch (error) {
                            taskData = null;
                        }
                    }

                    const currentPageURL = taskData ? taskData?.pageURL : '';
                    let taskNodePath = '';

                    let taskPublicStatusImgSrc = '';
                    let taskPublicStatusHint = 'Task publicity is unknown';
                    if (taskData && taskData.isPublic !== undefined) {
                        if (taskData.isPublic) {
                            taskPublicStatusImgSrc = this.srcVariables.iconSpotPublic;
                            taskPublicStatusHint = 'The task is public';
                        } else {
                            taskPublicStatusImgSrc = this.srcVariables.iconSpotPrivate;
                            taskPublicStatusHint = 'The task is private and visible only for registered DoBoard users';
                        }
                    }

                    if (currentPageURL === window.location.href) {
                        issuesQuantityOnPage++;
                        taskNodePath = taskData ? taskData.nodePath : '';
                    }

                    if (!showOnlyCurrentPage || currentPageURL === window.location.href) {
                        const taskFullDetails = getTaskFullDetails(tasksFullDetails, taskId);
                        const avatarData = getAvatarData(taskFullDetails);
                        const hasUpdates = !!(notifications?.find(item => +item?.task_id === elTask?.taskId));
                        const isDone = elTask.taskStatus === 'DONE';
                        const meta = JSON.parse(elTask.taskMeta);
                        const isNoRelevant = meta.pageURL && meta.pageURL === window.location.href && meta.nodePath && !spotFixRetrieveNodeFromPath(meta.nodePath);
                        const isTaskWithoutReference = !meta?.pageURL;

                        const elementBgCSSClass = isFinishedGroup
                            ? 'doboard_task_widget-task_row-grey'
                            : (isDone ? 'doboard_task_widget-task_row-green' : '');

                        const statusFixedHtml = !isNoRelevant ? (isFinishedGroup || isDone)
                            ? this.loadTemplate('fixedHtml')
                            : '' : '';

                        const amountOfComments = !isNoRelevant ? (isFinishedGroup || isDone)
                                ? ''
                                : `<span style="background-color: ${hasUpdates ? '#F08C43' : '#D6DDE3'}" class="doboard_task_widget-commentsIndicator">${elTask.commentsCount}</span>`
                            : '';

                        const listIssuesTemplateVariables = {
                            taskTitle: taskTitle || '',
                            taskAuthorAvatarImgSrc: taskFullDetails.taskAuthorAvatarImgSrc,
                            taskAuthorName: taskFullDetails.taskAuthorName,
                            taskPublicStatusImgSrc: taskPublicStatusImgSrc,
                            taskPublicStatusHint: taskPublicStatusHint,
                            taskLastMessage: ksesFilter(taskFullDetails.lastMessageText),
                            taskPageUrlFull: isTaskWithoutReference ? 'No link with content' : currentPageURL,
                            taskPageUrlTitle: isTaskWithoutReference ? '' : `The spot is located on this ${currentPageURL}`,
                            iconOfVisibility: elTask.task_type === 'PUBLIC' ? this.srcVariables.iconPublicSmall : this.srcVariables.iconLockSmall,
                            iconLinkChain: isTaskWithoutReference ? SpotFixSVGLoader.getAsDataURI('iconCrossedLinkChain') : this.srcVariables.iconLinkChain,
                            taskFormattedPageUrl: isTaskWithoutReference ? 'No link with content' : spotFixSplitUrl(currentPageURL),
                            taskPageUrl: isTaskWithoutReference ? 'No link with content' : spotfixStorage.getItem('maximize') === '1' ? currentPageURL : spotFixSplitUrl(currentPageURL),
                            taskLastUpdate: formatToDotMonthDate(elTask.taskLastUpdate),
                            nodePath: this.sanitizeNodePath(taskNodePath),
                            taskId: taskId,
                            avatarCSSClass: avatarData.avatarCSSClass,
                            avatarStyle: avatarData.avatarStyle,
                            taskAuthorInitials: avatarData.taskAuthorInitials,
                            initialsClass: avatarData.initialsClass,
                            classUnread: storageProvidedTaskHasUnreadUpdates(taskFullDetails.taskId) ? 'unread' : '',
                            noRelevantHtml: isNoRelevant ? this.loadTemplate('noRelevantHtml') : '',
                            elementBgCSSClass,
                            statusFixedHtml,
                            amountOfComments
                        };

                        if (taskData && this.isSpotHaveToBeHighlighted(taskData)) {
                            spotsToBeHighlighted.push(taskData);
                        }
                        clearTimeout(this.timerToOpenWrap);
                        return this.loadTemplate('list_issues', listIssuesTemplateVariables);
                    }

                    return '';
                };

                let activeTasksHtml = '';
                for (const elTask of activeTasks) {
                    activeTasksHtml += generateTaskHtml(elTask, false);
                }
                const activeTasksContainer = document.querySelector(".doboard_task_widget-all_issues-container-active");

                if (activeTasksHtml && activeTasksContainer) {
                    activeTasksContainer.innerHTML += activeTasksHtml;
                }

                if (finishedTasks.length > 0) {
                    let finishedTasksContent = '';
                    for (const elTask of finishedTasks) {
                        finishedTasksContent += generateTaskHtml(elTask, true);
                    }

                    const finishedSectionHTML = this.loadTemplate('finishedTasksSection', {
                        finishedCount: finishedTasks.length,
                        iconFinishedTitle: this.srcVariables.iconFinishedTitle,
                        finishedTasksContent: finishedTasksContent
                    });

                    if (activeTasksContainer) {
                        activeTasksContainer.insertAdjacentHTML('afterend', finishedSectionHTML);
                    }

                    const finishedHeader = document.getElementById('finishedTasksHeader');
                    const finishedContainer = document.getElementById('finishedTasksContainer');
                    if (finishedHeader && finishedContainer) {
                        finishedHeader.onclick = () => {
                            finishedContainer.classList.toggle('expanded');
                            finishedHeader.classList.toggle('expanded');

                            if (finishedContainer.classList.contains('expanded')) {
                                spotFixHighlightElements(spotsToBeHighlighted, this);
                            } else {
                                spotFixRemoveHighlights();
                                spotFixHighlightElements(spotsToBeHighlighted.filter(item => !item.isFixed), this);
                            }

                            setTimeout(() => {
                                if (finishedContainer.classList.contains('expanded')) {
                                    const children = finishedContainer.children;
                                    if (children.length > 0) {
                                        const targetIndex = Math.min(2, children.length - 1);
                                        children[targetIndex].scrollIntoView({
                                            behavior: 'smooth',
                                            block: 'nearest',
                                        });
                                    }
                                }
                            }, 350);
                        };
                    }
                }

                this.savedIssuesQuantityOnPage = issuesQuantityOnPage;
                this.savedIssuesQuantityAll = tasks.length;
                const finishedSpotsListHeader = document.getElementById('finishedTasksHeader');
                if (finishedSpotsListHeader?.classList?.contains('expanded')) {
                    spotFixHighlightElements(spotsToBeHighlighted, this);
                } else {
                    spotFixRemoveHighlights();
                    spotFixHighlightElements(spotsToBeHighlighted.filter(item => !item.isFixed), this);
                }
                const headerSpan = document.querySelector('.doboard_task_widget-header span');
                if (headerSpan) {
                    headerSpan.innerHTML = ksesFilter('All spots ' + getIssuesCounterString(this.savedIssuesQuantityOnPage, this.savedIssuesQuantityAll));
                }
            }

            if (tasks.length === 0) {
                document.querySelector(".doboard_task_widget-all_issues-container").innerHTML =
                    ksesFilter('<div class="doboard_task_widget-issues_list_empty">The issues list is empty</div>');
            }

            if (activeTasks?.length === 0 && finishedTasks?.length !== 0) {
                const container = document.querySelector(".doboard_task_widget-all_issues-container");
                if (container) {
                    const messageHtml = ksesFilter('<div class="doboard_task_widget-issues_list_empty">You’re also welcome to review spelling, grammar, ' +
                        'or ask a question related to this page. Mark any content on the page or post an <button type="button">open spot</button></div>');
                    container.insertAdjacentHTML('afterbegin', messageHtml);
                }
            }

            // Save the rendered issues list HTML, highlight data, and cache timestamp.
            const finalContainer = document.querySelector(".doboard_task_widget-all_issues-container");
            if (finalContainer) {
                this.cachedHTML = finalContainer.innerHTML;
                this.cachedSpotsToBeHighlighted = spotsToBeHighlighted;
                this.htmlCacheTimestamp = Date.now();
                this.cachedSessionIdAI = spotfixStorage.getItem('spotfix_session_id') || '';
            }

            this.bindIssuesClick();
            hideContainersSpinner(false);
            break;
        case 'user_menu':

            setToggleStatus(this);

            const user = await getUserDetails(this.params, this.nonRequesting);
            if(!this.nonRequesting) await getReleaseVersion();
            if (this.socket_type_name !== 'user_menu') {
                return widgetContainer;
            }
            let userMenuSpotfixVersion = '';
            const userMenuVersion = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            userMenuSpotfixVersion = userMenuVersion ? `Spotfix version ${userMenuVersion}.` : '';

            templateVariables.spotfixVersion = userMenuSpotfixVersion || '';

            if(user){
                templateVariables.userName = user.name || 'Guest';
                templateVariables.email = user.email || getSpotfixEmail() || '';
                if(user?.avatar?.s) templateVariables.avatar = user?.avatar?.s;
            }

            widgetContainer.innerHTML = this.loadTemplate('user_menu', templateVariables);

            const buttonLeft = document.getElementById('spotfix_widget-task-menu_left');
            const buttonRight = document.getElementById('spotfix_widget-task-menu_right');

            if (horizontalPosition === 'left' && buttonLeft) {
                buttonLeft.style.color = '#2f68b7';
                buttonLeft.style.cursor = 'default';
            } else if(buttonRight) {
                buttonRight.style.color = '#2f68b7';
                buttonRight.style.cursor = 'default';
            }

            buttonLeft?.addEventListener('click', () => {
                spotfixStorage.setItem('horizontalPosition', 'left');
                this.createWidgetElement('user_menu');
            });
            buttonRight?.addEventListener('click', () => {
                spotfixStorage.setItem('horizontalPosition', 'right');
                this.createWidgetElement('user_menu');
            });

            const screenDblckickToggle = document.getElementById('spofix-screen-dblckick-list');
            if (screenDblckickToggle) {
                screenDblckickToggle.checked = !!+spotfixStorage.getItem('spofix-screen-dblckick');
                screenDblckickToggle.addEventListener('change', (el) => {
                    spotfixStorage.setItem('spofix-screen-dblckick', `${+el.target.checked}`)
                });
            }

            document.body.appendChild(widgetContainer);
            setToggleStatus(this);
            checkLogInOutButtonsVisible();
            this.bindShowLoginFormEvents();
            this.bindWidgetInputsInteractive();

            break;
        case 'spot_menu':
            if (!this.spotMenuCache) {
                this.spotMenuCache = {};
            }

            const nowSM = Date.now();
            const currentTaskIdSM = this.currentActiveTaskId;
            const taskCacheSM = this.spotMenuCache[currentTaskIdSM];

            const isCacheValidSM = taskCacheSM && (nowSM - taskCacheSM.timestamp < 60000) && !this.nonRequesting;

            if (isCacheValidSM) {
                widgetContainer.innerHTML = taskCacheSM.widgetHTML;
                if (!document.body.contains(widgetContainer)) {
                    document.body.appendChild(widgetContainer);
                }

                const currentUserId = spotfixStorage.getItem('spotfix_user_id') || 0;
                const unsubscribeElem = document.getElementById('unsubscribe_from_spot');
                const highlightElem = document.getElementById('highlight_the_spot');

                if (unsubscribeElem && taskCacheSM.isViewer) {
                    unsubscribeElem.checked = true;
                }
                if (highlightElem && currentUserId) {
                    const highlightStatuses = JSON.parse(spotfixStorage.getItem('spotfix_highlight_statuses') || '{}');
                    highlightElem.checked = highlightStatuses[currentUserId]?.[currentTaskIdSM] ?? true;
                }
                if (!spotfixStorage.getItem('spotfix_session_id')) {
                    if (unsubscribeElem) unsubscribeElem.disabled = true;
                    if (highlightElem) highlightElem.disabled = true;
                }

                break;
            }

            if (!this.nonRequesting) await getReleaseVersion();

            let spotfixVersion = '';
            const spotMenuVersion = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            spotfixVersion = spotMenuVersion ? `Spotfix version ${spotMenuVersion}.` : '';
            templateVariables.spotfixVersion = spotfixVersion || '';

            let allTasks = this.allTasksData;

            if (this.nonRequesting) {
                allTasks = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
                this.allTasksData = allTasks;
            }

            if (this.socket_type_name !== 'spot_menu') {
                return widgetContainer;
            }

            const currentTask = allTasks.find(task => +task.taskId === +this.currentActiveTaskId);

            templateVariables.taskName = currentTask.taskTitle;
            templateVariables.taskType = currentTask.task_type === 'PUBLIC' ? this.srcVariables.iconPublicDark : this.srcVariables.iconLockDark;
            templateVariables.doboardLink = `https://app.doboard.com/${spotfixStorage.getItem('spotfix_company_id')}/task/${currentTask.taskId}?token=${currentTask.taskToken}`;
            templateVariables.doboardLinkShort = `https://app.doboard.com/${spotfixStorage.getItem('spotfix_company_id')}/task/${currentTask.taskId}`;
            templateVariables.spotLink = spotFixGetSpotLink(currentTask);

            const currentUserId = spotfixStorage.getItem('spotfix_user_id') || 0;

            const users = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
            const usersFiltered = users.filter(user => currentTask?.viewers?.includes(user.user_id));

            templateVariables.viewersCount = `${usersFiltered.length || 0} members`;

            if (usersFiltered.length) {
                templateVariables.viewers = usersFiltered.map(user => {
                    return `<div class="spotfix_widget-task-menu_user">
            <span><img alt="" src="${user?.avatar?.s || templateVariables.avatar}" />${user.name || 'Anonymous'}</span><span>${user?.position || ''}</span>
        </div>`
                }).join('');
            }

            if (this.socket_type_name !== 'spot_menu') {
                return widgetContainer;
            }

            widgetContainer.innerHTML = this.loadTemplate('spot_menu', templateVariables);
            document.body.appendChild(widgetContainer);

            const isViewer = currentTask?.viewers?.includes(+currentUserId);
            const unsubscribeElem = document.getElementById('unsubscribe_from_spot');
            const highlightElem = document.getElementById('highlight_the_spot');

            if (isViewer && unsubscribeElem) {
                unsubscribeElem.checked = true;
            }
            if (currentUserId && highlightElem) {
                const highlightStatuses = JSON.parse(spotfixStorage.getItem('spotfix_highlight_statuses') || '{}');
                highlightElem.checked = highlightStatuses[currentUserId]?.[this.currentActiveTaskId] ?? true;
            }
            if (!spotfixStorage.getItem('spotfix_session_id')) {
                if (unsubscribeElem) unsubscribeElem.disabled = true;
                if (highlightElem) highlightElem.disabled = true;
            }

            this.spotMenuCache[currentTaskIdSM] = {
                timestamp: Date.now(),
                widgetHTML: widgetContainer.innerHTML,
                isViewer: isViewer
            };

            break;
        case 'concrete_issue':
            if (this.nonRequesting) {
                hideContainersSpinner();
                this.allTasksData = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
            } else {
                changeSize(container);
            }

            if (!this.concreteIssueCache) {
                this.concreteIssueCache = {};
            }

            const nowCI = Date.now();
            const currentTaskId = this.currentActiveTaskId;
            const taskCache = this.concreteIssueCache[currentTaskId];

            const currentSessionId = spotfixStorage.getItem('spotfix_session_id') || '';
            const isSessionStateValid = taskCache && (taskCache.sessionId === currentSessionId);
            const isConcreteCacheValid = taskCache && (nowCI - taskCache.timestamp < 15000) && !this.nonRequesting && isSessionStateValid;

            if (isConcreteCacheValid) {
                widgetContainer.innerHTML = taskCache.widgetHTML;
                if (!document.body.contains(widgetContainer)) {
                    document.body.appendChild(widgetContainer);
                }

                const issuesCommentsContainer = document.querySelector('.doboard_task_widget-concrete_issues-container');
                if (issuesCommentsContainer) {
                    issuesCommentsContainer.innerHTML = taskCache.commentsHTML;
                }

                const issueTitleElement = document.querySelector('.doboard_task_widget-issue-title-text');
                if (issueTitleElement) {
                    issueTitleElement.innerText = ksesFilter(taskCache.issueTitle);
                    issueTitleElement.title = issueTitleElement.innerText;
                }

                spotFixRemoveHighlights();
                if (taskCache.meta && taskCache.nodePath) {
                    spotFixHighlightElements([{...taskCache.meta, taskId: currentTaskId}], this);
                    if (typeof spotFixScrollToNodePath === 'function') {
                        spotFixScrollToNodePath(taskCache.nodePath);
                    }
                }

                this.bindImageAttachmentClicks();

                if (window.MessageEditorIframe.iframe) {
                    window.MessageEditorIframe.remove();
                }

                let savedComments = spotfixStorage.getItem('spotfix_comment_draft');
                let savedDraftText = '';
                if (savedComments) {
                    try { savedDraftText = JSON.parse(savedComments)[`${currentTaskId}`] || ''; } catch (err){}
                }

                const mainThis = this;
                window.MessageEditorIframe.create({
                    savedContent: savedDraftText,
                    onReady: function() {
                        const container = document.querySelector('.doboard_task_widget-concrete_issues-container');
                        if (container) {
                            setTimeout(() => { container.scrollTo({top: container.scrollHeight, behavior: 'smooth'}); }, 50);
                        }
                    },
                    handlers: {
                        onChange: function(content) {
                            let contentForSaving = spotfixStorage.getItem('spotfix_comment_draft');
                            contentForSaving = contentForSaving ? JSON.parse(contentForSaving) : {};
                            contentForSaving[`${currentTaskId}`] = content;
                            try { spotfixStorage.setItem('spotfix_comment_draft', JSON.stringify(contentForSaving)); } catch (err){}
                        },
                        onAttachmentClick: function() { mainThis.fileUploader?.fileInput?.click(); },
                        onScreenshotClick: function() { mainThis.fileUploader?.makeScreenshot(); },
                        onSendComment: function(eventData) {
                            clickHandler(mainThis, null, eventData.content);
                            let contentForSaving = spotfixStorage.getItem('spotfix_comment_draft');
                            if (contentForSaving) {
                                contentForSaving = JSON.parse(contentForSaving);
                                delete contentForSaving[`${currentTaskId}`];
                                spotfixStorage.setItem('spotfix_comment_draft', JSON.stringify(contentForSaving));
                            }
                        },
                    },
                }).catch(function(error) {
                    console.error('Failed to initialize MessageEditorIframe.', error);
                });

                this.fileUploader.init();
                hideContainersSpinner();
                break;
            }

            if(!this.nonRequesting && this.currentActiveTaskId) {
                updateNotificationsDoboard(this.currentActiveTaskId, this.params.projectToken, this.params.accountId)
                    .catch((error) => console.error('SpotFix notifications update error:', error));
            }

            const userId = spotfixStorage.getItem('spotfix_user_id') || 0;
            if(userId) {
                const usersList = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
                templateVariables.userAvatar = usersList.find(user => +user?.user_id === +userId)?.avatar?.s || templateVariables.userAvatar;
            }
            tasksFullDetails = await getTasksFullDetails(this.params, this.allTasksData, this.currentActiveTaskId, this.nonRequesting);
            const taskDetails = await getTaskFullDetails(tasksFullDetails, this.currentActiveTaskId, this.nonRequesting);

            const taskName = taskDetails.task_type === 'PRIVATE' ? '' : tasksFullDetails.taskName || taskDetails?.issueTitle;

            const issueTitleElement = document.querySelector('.doboard_task_widget-issue-title-text');
            if (issueTitleElement) {
                issueTitleElement.innerText = ksesFilter(taskName || '');
                issueTitleElement.title = issueTitleElement.innerText;
            }

            templateVariables.issueTitle = taskName;
            templateVariables.issueComments = taskDetails?.issueComments;
            templateVariables.amountOfComments = taskDetails.task_type === 'PRIVATE' ? '' : `${taskDetails?.issueComments.length || 0} messages`;

            let nodePath = null;
            const currentTaskData = this.allTasksData.find((element) => String(element.taskId) === String(taskDetails.taskId));
            let meta = null;

            if (currentTaskData && currentTaskData.taskMeta) {
                try {
                    meta = JSON.parse(currentTaskData.taskMeta);
                    nodePath = meta.nodePath || null;
                } catch (e) { nodePath = null; meta = null; }
            }

            templateVariables.taskPageUrl = meta?.pageURL;
            templateVariables.taskFormattedPageUrl = '';
            let taskFormattedPageUrl = '';

            const issueLinkElement = document.getElementById('spotfix_doboard_task_widget_url');
            const isPageUrlString = typeof meta?.pageURL === 'string';

            if (isPageUrlString) {
                taskFormattedPageUrl = meta.pageURL.replace(window.location.origin, '');
                taskFormattedPageUrl = taskFormattedPageUrl.length < 2
                    ? meta.pageURL.replace(/^https?:\/\//, '')
                    : taskFormattedPageUrl;
            }

            if (meta && (isPageUrlString || issueLinkElement)) {
                if (meta.pageURL && meta.pageURL === window.location.href && meta.nodePath && !spotFixRetrieveNodeFromPath(meta.nodePath)) {
                    templateVariables.taskFormattedPageUrl = `<span>The link to the content has been lost because the content was changed, deleted, or moved to another URL.</span>`;
                } else if (meta?.pageURL) {
                    const safeUrl = this.escapeHtml(getSafeUrl(meta.pageURL));
                    const safeText = this.escapeHtml(taskFormattedPageUrl);
                    templateVariables.taskFormattedPageUrl = `<a rel="nofollow" style="word-break: break-all" href="${safeUrl}">${safeText}</a>`;
                } else {
                    templateVariables.taskFormattedPageUrl = `<span>This spot does not have a link to the page.</span>`;
                }
            }

            templateVariables.contenerClasess = +spotfixStorage.getItem('maximize')
                ? 'doboard_task_widget-container-maximize doboard_task_widget-container' : 'doboard_task_widget-container'
            if (this.nonRequesting) {
                const containerEl = document.getElementById('doboard_task_widget_concrete-container');
                if (containerEl) {
                    containerEl.className = templateVariables.contenerClasess;
                }
            }
            if (!this.nonRequesting) {
                widgetContainer.innerHTML = this.loadTemplate('concrete_issue', templateVariables);
                document.body.appendChild(widgetContainer);
            }

            spotFixRemoveHighlights();

            if (meta && nodePath) {
                spotFixHighlightElements([{...meta, taskId: currentTaskData.taskId}], this);
                if (typeof spotFixScrollToNodePath === 'function') {
                    spotFixScrollToNodePath(nodePath);
                }
            }

            const issuesCommentsContainer = document.querySelector('.doboard_task_widget-concrete_issues-container');
            if (!issuesCommentsContainer) return;

            let dayMessagesData = [];
            const initIssuerID = spotfixStorage.getItem('spotfix_user_id');
            let userIsIssuer = false;
            if ( taskDetails.issueComments.length > 0 ) {
                storageRemoveUnreadUpdateForTaskID(taskDetails.taskId);
                issuesCommentsContainer.innerHTML = ksesFilter('');
                for (const comment of taskDetails.issueComments) {
                    userIsIssuer = Number(initIssuerID) === Number(comment.commentUserId);
                    const avatarData = getAvatarData({
                        taskAuthorAvatarImgSrc: comment.commentAuthorAvatarSrc,
                        taskAuthorName: comment.commentAuthorName,
                    });
                    let attachmentsHTML = '';
                    if (comment.commentAttachments && comment.commentAttachments.length > 0) {
                        for (const att of comment.commentAttachments) {
                            const attFilename = att.filename || att.URL?.split('/').pop() || 'File';
                            const attUrl = att.URL || '#';
                            const attThumbnailUrl = att.URL_thumbnail || att.URL || '#';
                            const attIcon = SpotFixSVGLoader.getAttachmentIcon(attFilename, attUrl, attThumbnailUrl);
                            const attIsImage = this.isImageFile(attFilename);
                            const attIsText = this.isTextFile(attFilename);
                            let attClass = '';
                            if (attIsImage) {
                                attClass = 'image-attachment';
                            } else if (attIsText) {
                                attClass = 'text-attachment';
                            }
                            attachmentsHTML += this.loadTemplate('concrete_issue_attachment', {
                                attachmentUrl: attUrl,
                                attachmentFilename: attFilename,
                                attachmentIcon: attIcon,
                                attachmentClass: attClass,
                                attachmentIsImage: attIsImage ? 'true' : 'false',
                            });
                        }
                    }

                    const baseCommentUrl = spotFixGetTaskBaseUrl(currentTaskData?.taskMeta);
                    const commentTaskId = currentTaskData?.taskId ?? taskDetails?.taskId;
                    const commentLink = `${baseCommentUrl}#spotfix_comment_${commentTaskId}_${comment?.commentId}`;

                    const commentData = {
                        commentAuthorName: comment.commentAuthorName,
                        commentBody: comment.commentBody,
                        commentDate: comment.commentDate,
                        commentTime: comment.commentTime,
                        commentId: `spotfix_comment_${comment?.commentId}`,
                        commentLink: commentLink || '',
                        commentAttachments: attachmentsHTML,
                        issueTitle: templateVariables.issueTitle,
                        avatarCSSClass: avatarData.avatarCSSClass,
                        avatarStyle: avatarData.avatarStyle,
                        taskAuthorInitials: avatarData.taskAuthorInitials,
                        initialsClass: avatarData.initialsClass,
                        issueMessageClassOwner: userIsIssuer ? 'owner' : 'guest',
                    };
                    if (dayMessagesData[comment.commentDate] === undefined) {
                        dayMessagesData[comment.commentDate] = [];
                        dayMessagesData[comment.commentDate].push(commentData);
                    } else {
                        dayMessagesData[comment.commentDate].push(commentData);
                    }
                }
                let daysWrapperHTML = '';

                for (const day in dayMessagesData) {
                    let currentDayMessages = dayMessagesData[day];
                    let dayMessagesWrapperHTML = '';
                    currentDayMessages.sort((a, b) => a.commentTime.localeCompare(b.commentTime));
                    for (const messageId in currentDayMessages) {
                        let currentMessageTemplateVariables = currentDayMessages[messageId];
                        dayMessagesWrapperHTML += this.loadTemplate('concrete_issue_messages', currentMessageTemplateVariables);
                    }
                    daysWrapperHTML += this.loadTemplate('concrete_issue_day_content',
                        {
                            dayContentMonthDay: day,
                            dayContentMessages: dayMessagesWrapperHTML,
                            statusFixedHtml: tasksFullDetails?.taskStatus !== 'DONE' ? '' : this.loadTemplate('fixedTaskHtml')
                        },
                    );
                }

                if (!this.nonRequesting) {
                    issuesCommentsContainer.innerHTML = daysWrapperHTML;
                } else {
                    if (issuesCommentsContainer.innerHTML !== daysWrapperHTML) {
                        issuesCommentsContainer.innerHTML = daysWrapperHTML;
                    }
                }

                this.bindImageAttachmentClicks();

            } else {
                issuesCommentsContainer.innerHTML = ksesFilter('No comments');
            }
            if(taskDetails.task_type === 'PRIVATE'){
                issuesCommentsContainer.innerHTML = `<span style="text-align: center">
            This Spot is not available for public viewing. To share it publicly, enable public access in doBoard.com → 
            Project → Board → Task Settings. Once enabled, the Spot will be accessible to anyone on the Internet.</span>`
            }

            const mainThis = this;
            const fileUploader = this.fileUploader;

            if (window.MessageEditorIframe.iframe && !this.nonRequesting) {
                window.MessageEditorIframe.remove();
            }
            if(!this.nonRequesting) {
                const draftKey =  mainThis.currentActiveTaskId ;
                let savedComments = spotfixStorage.getItem('spotfix_comment_draft')
                let savedDraftText = '';
                if (savedComments) {
                    try {
                        savedDraftText = JSON.parse(savedComments)[`${mainThis.currentActiveTaskId}`] || '';
                    } catch (err){}
                }

                window.MessageEditorIframe.create({
                    savedContent: savedDraftText,
                    onReady: function() {
                        if (!mainThis.nonRequesting) {
                            const container = document.querySelector('.doboard_task_widget-concrete_issues-container');
                            if (container) {
                                setTimeout(() => {
                                    if (+taskDetails.taskId === +mainThis.currentActiveTaskId && mainThis.currentActiveCommentId){
                                        const targetComment = document.getElementById(`spotfix_comment_${mainThis.currentActiveCommentId}`);
                                        if (targetComment) {
                                            targetComment.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                        }
                                    } else {
                                        const scrollPosition = container.scrollHeight;
                                        container.scrollTo({top: scrollPosition, behavior: 'smooth'});
                                    }
                                }, 50);
                            }
                        }
                    },
                    handlers: {
                        onChange: function(content) {
                            let contentForSaving = spotfixStorage.getItem('spotfix_comment_draft');
                            contentForSaving = contentForSaving ? JSON.parse(contentForSaving) : {};
                            contentForSaving[`${mainThis.currentActiveTaskId}`] = content;
                            try {
                                spotfixStorage.setItem('spotfix_comment_draft', JSON.stringify(contentForSaving));
                            } catch (err){}
                        },
                        onAttachmentClick: function() { fileUploader?.fileInput?.click(); },
                        onScreenshotClick: function() { fileUploader?.makeScreenshot(); },
                        onSendComment: function(eventData) {
                            clickHandler(mainThis, null, eventData.content);
                            let contentForSaving = spotfixStorage.getItem('spotfix_comment_draft');
                            if (contentForSaving) {
                                contentForSaving = JSON.parse(contentForSaving);
                                delete contentForSaving[`${mainThis.currentActiveTaskId}`];
                                spotfixStorage.setItem('spotfix_comment_draft', JSON.stringify(contentForSaving));
                            }
                        },
                    },
                }).catch(function(error) {console.error('Failed to create message editor:', error);});
            }
            if(this.nonRequesting) {
                const container = document.querySelector('.doboard_task_widget-concrete_issues-container');
                if (container) {
                    setTimeout(() => {
                        container.scrollTo({top: container.scrollHeight, behavior: 'smooth'});
                    }, 50);
                }
            }

            hideContainersSpinner();
            if(taskDetails.task_type !== 'PRIVATE') this.fileUploader.init();

            if (taskDetails.task_type === 'PRIVATE') {
                const openSpotMenuButton = document.getElementById('openSpotMenuButton');
                if(openSpotMenuButton) openSpotMenuButton.style.display = 'none';
                const messageContainer = document.getElementById('spotfix_widget_task_send_message_container');
                if (messageContainer) {
                    messageContainer.style.pointerEvents = 'none';
                    messageContainer.style.opacity = '0.6';
                }
            }

            this.concreteIssueCache[currentTaskId] = {
                timestamp: Date.now(),
                widgetHTML: widgetContainer.innerHTML,
                commentsHTML: issuesCommentsContainer ? issuesCommentsContainer.innerHTML : '',
                issueTitle: templateVariables.issueTitle,
                meta: meta,
                nodePath: nodePath,
                sessionId: spotfixStorage.getItem('spotfix_session_id') || ''
            };

            const spotfix_license_status = spotfixStorage.getItem('spotfix_license_status');
            const messageContainer = document.getElementById('spotfix_widget_task_send_message_container');
            if(spotfix_license_status && spotfix_license_status !== "ACTIVE") {
                this.registrationShowMessage('Your license has expired. Please renew it under the organization owner\'s account by navigating to Profile Picture → Company settings', 'error', true);
                if(messageContainer) messageContainer.style.display = 'none';
            }

        async function clickHandler(mainThis, editor, contentFromIframe)  {
            const sendButton = document.querySelector('.doboard_task_widget-send_message_button');
            const sendMessageContainer = sendButton?.closest('.doboard_task_widget-send_message');
            const input = sendMessageContainer?.querySelector('.doboard_task_widget-send_message_input');

            let commentText;
            if (contentFromIframe) {
                commentText = contentFromIframe.trim();
            } else if (editor) {
                commentText = editor?.getContent({ format: 'html' })?.trim();
            }

            if (!mainThis?.fileUploader?.hasFiles() && !commentText) return;

            if(input) input.disabled = true;
            if(sendButton) sendButton.disabled = true;

            let newCommentResponse = null;

            try {
                newCommentResponse = await addTaskComment(mainThis.params, mainThis.currentActiveTaskId,
                    commentText ? commentText : mainThis?.fileUploader?.hasFiles() ? ' ' : null);
                if(input) input.value = '';

                if (mainThis.concreteIssueCache) {
                    delete mainThis.concreteIssueCache[mainThis.currentActiveTaskId];
                }

                if(wsSpotfix.isActive()){
                    await mainThis.createWidgetElement('concrete_issue', true);
                    window.MessageEditorIframe.setContent('');
                    const filesContainer = document.getElementById('doboard_task_widget__file-upload__wrapper');
                    if(filesContainer) filesContainer.style.display = 'none';
                } else {
                    await mainThis.createWidgetElement('concrete_issue');
                }
                hideContainersSpinner(false);
            } catch (err) {
                alert('Error when adding a comment: ' + err?.message);
            }

            if (mainThis && mainThis?.fileUploader?.hasFiles() && newCommentResponse !== null && newCommentResponse?.hasOwnProperty('commentId')) {
                const sessionId = spotfixStorage.getItem('spotfix_session_id');
                const attachmentsSendResult = await mainThis?.fileUploader?.sendAttachmentsForComment(mainThis?.params, sessionId, newCommentResponse?.commentId);
            }

            if(input) input.disabled = false;
        };

            break;

        default:
            break;
        }

        if(!nonRequesting) {
            const backToAllIssuesController = document.querySelector('.doboard_task_widget_return_to_all');
            const widgetClass = this;
            if (backToAllIssuesController) {
                backToAllIssuesController.addEventListener('click', function(e, self = widgetClass) {
                    self.createWidgetElement('all_issues');
                });
            }
        }

        const paperclipController = document.querySelector('.doboard_task_widget-send_message_paperclip');
        if ( paperclipController ) {
            this.fileUploader.bindPaperClipAction(paperclipController);
        }

        let destroyWidget;

        if (this.type_name === 'wrap' || this.type_name === 'wrap_review') {
            destroyWidget = initSpotfixWidget({horizontalPosition});
        }

        document.querySelector('.doboard_task_widget-close_btn')?.addEventListener('click', (e) => {
            const widgetContainer = e.target.closest('.doboard_task_widget-container');
            if (widgetContainer && widgetContainer.querySelector('.doboard_task_widget-create_issue')) {
                // If it Create issue interface - do not close widget
                storageSetWidgetIsClosed(false);
            }
            if(destroyWidget) destroyWidget();
            this.hide();
        }) || '';

        const openUserMenuButton = document.querySelector('#openUserMenuButton');
        if (openUserMenuButton) {
            openUserMenuButton.onclick = () => this.createWidgetElement('user_menu');
        }
        const openSpotMenuButton = document.querySelector('#openSpotMenuButton');
        if (openSpotMenuButton) {
            openSpotMenuButton.onclick = () => this.createWidgetElement('spot_menu');
        }
        document.querySelector('#unsubscribe_from_spot')?.addEventListener('change', () => {
            const currentUserId = +spotfixStorage.getItem('spotfix_user_id');

            if (!currentUserId) return;

            const task = this.allTasksData.find(task => +task.taskId === +this.currentActiveTaskId);
            const viewers = task?.viewers || [];

            let newViewers;

            if (viewers.includes(currentUserId)) {
                newViewers = viewers.filter(item => +item !== currentUserId);
            } else {
                newViewers = [...viewers, currentUserId];
            }

            const filteredUsersIds = newViewers.join(',');

            updateViewersDoboard(
                filteredUsersIds,
                this.currentActiveTaskId,
                this.params.projectToken,
                this.params.accountId
            ).then(() => {
                setTimeout(() => {
                    this.createWidgetElement(this.socket_type_name, true);
                }, 500);
            });
        }) || '';

        document.querySelector('#highlight_the_spot')?.addEventListener('change', (e) => {
            const currentUserId = spotfixStorage.getItem('spotfix_user_id');
            if (!currentUserId) return;

            const highlightStatuses = JSON.parse(
                spotfixStorage.getItem('spotfix_highlight_statuses') || '{}'
            );

            if (!highlightStatuses[currentUserId]) {
                highlightStatuses[currentUserId] = {};
            }

            highlightStatuses[currentUserId][this.currentActiveTaskId] = e.target.checked;

            spotfixStorage.setItem(
                'spotfix_highlight_statuses',
                JSON.stringify(highlightStatuses)
            );
        });

        document.getElementById('spotfix-widget-create-task-visibility')?.addEventListener('change', () => {
            this.new_task_type = this.new_task_type === 'PUBLIC' ? 'REGULAR' : 'PUBLIC';
        }) || '';

        document.querySelector('#doboard_task_widget-user_menu-logout_button')?.addEventListener('click', () => {
            logoutUserDoboard(this.params.projectToken);
        }) || '';

        if(!nonRequesting) {
            document.getElementById('addNewTaskButton')?.addEventListener('click', async () => {
                if (this.type_name !== 'create_issue') await this.createWidgetElement('create_issue');
            }) || '';
        }

        const maximizeButton = document.getElementById('maximizeWidgetContainer');
        if (maximizeButton) maximizeButton.onclick = () => {
            const container = document.querySelector('.doboard_task_widget-container');
            if (!container) return;
            const authInputsContainer = document.querySelector('.doboard_task_widget-auth-inputs-container');

            const isMaximized = container.classList.contains('doboard_task_widget-container-maximize');

            if (isMaximized) {
                spotfixStorage.setItem('maximize', '0');
                container.classList.remove('doboard_task_widget-container-maximize');
                document.querySelector('#maximizeWidgetContainer img').src = SpotFixSVGLoader.getAsDataURI('iconMaximize');

                if (authInputsContainer) authInputsContainer.classList?.remove('doboard_task_widget-auth-inputs-container-maximized');

                if (this.type_name === 'all_issues') {
                    document
                        .querySelectorAll('.spotfix_widget_task_url-full')
                        .forEach(el => (el.style.display = 'none'));
                    document
                        .querySelectorAll('.spotfix_widget_task_url')
                        .forEach(el => (el.style.display = 'none'));
                    document
                        .querySelectorAll('.spotfix_widget_task_url-short')
                        .forEach(el => (el.style.display = 'inline'));
                }
            } else {
                spotfixStorage.setItem('maximize', '1');
                container.classList.add('doboard_task_widget-container-maximize');

                document.querySelector('#maximizeWidgetContainer img').src = SpotFixSVGLoader.getAsDataURI('iconMinimize');

                if (authInputsContainer) authInputsContainer.classList?.add('doboard_task_widget-auth-inputs-container-maximized');

                if (this.type_name === 'all_issues') {
                    document
                        .querySelectorAll('.spotfix_widget_task_url-full')
                        .forEach(el => (el.style.display = 'inline'));
                    document
                        .querySelectorAll('.spotfix_widget_task_url-short')
                        .forEach(el => (el.style.display = 'none'));
                    document
                        .querySelectorAll('.spotfix_widget_task_url')
                        .forEach(el => (el.style.display = 'none'));
                }

            }
        };


        document.querySelector('#doboard_task_widget-user_menu-signlog_button')?.addEventListener('click', () => {
            const loginContainer = document.getElementById('doboard_task_widget-input-container-login');
            if(loginContainer) loginContainer.style.display = 'block';
        }) || '';

        const backButton = document.querySelector('#spotfix_back_button');
        if (backButton) {
            backButton.onclick = async () => {
                await this.createWidgetElement(this.type_name);
                this.bindWidgetInputsInteractive();
            };
        }

        wsSpotfix.onMessage(() => {
            this.createWidgetElement(this.socket_type_name, true)
        });

        // Customising accordion dropdown
        const accordionController = document.querySelector('.doboard_task_widget-login span');
        if ( accordionController ) {
            const context = this;
            accordionController.addEventListener('click', function() {
                const loginSection = this.closest('.doboard_task_widget-login');
                const requireFullRegistration = spotfixStorage.getItem('spotfix_require_full_registration') === '1';
                const sessionIdExists = !!spotfixStorage.getItem('spotfix_session_id');

                if (requireFullRegistration && !sessionIdExists) {
                    loginSection.classList.add('active');
                } else {
                    loginSection.classList.toggle('active');
                }

                // Scroll
                context.positionWidgetContainer();
                setTimeout(() => {
                    if( +spotfixStorage.getItem('maximize') ) {
                        document.querySelector('.doboard_task_widget-auth-inputs-container')
                            .classList.add('doboard_task_widget-auth-inputs-container-maximized');
                    } else {
                        document.querySelector('.doboard_task_widget-auth-inputs-container')
                            .classList.remove('doboard_task_widget-auth-inputs-container-maximized');
                    }

                    const contentContainer = document.querySelector('.doboard_task_widget-content');
                    contentContainer.scrollTo({
                        top: contentContainer.scrollHeight,
                        behavior: 'smooth'
                    });
                }, 0);
            });
        }

        if(!nonRequesting) {
            document.querySelector('.doboard_task_widget-issues_list_empty button')?.addEventListener('click', () => {
                if (this.type_name !== 'create_issue') this.createWidgetElement('create_issue');
            });
        }

        document.getElementById('doboard_task_widget-title')?.addEventListener('change', (e) => {
            spotfixStorage.setItem('spotfix-title-ls', e.target.value);
            if (e.target.value.length < 1) {
                document.querySelector('.spotfix_placeholder_title').style.display = 'block';
            }
        });

        return widgetContainer;
    }



    bindIssuesClick() {
        document.querySelectorAll('.issue-item').forEach(item => {
            item.addEventListener('click', async (event) => {
                const titleEl = event.target.closest('.doboard_task_widget-task_title');

                if (!titleEl || !item.contains(titleEl)) {
                    return;
                }

                let nodePath = null;
                try {
                    nodePath = JSON.parse(item.getAttribute('data-node-path'));
                } catch (error) {
                    nodePath = null;
                }

                if (nodePath) {
                    spotFixScrollToNodePath(nodePath);
                }

                this.currentActiveTaskId = item.getAttribute('data-task-id');
                await this.showOneTask();
            });
        });
    }


    /**
     * Show one task
     *
     * @return {Promise<void>}
     *
     */
    async showOneTask() {
        await this.createWidgetElement('concrete_issue');
        const taskHighlightData = this.getTaskHighlightData(this.currentActiveTaskId)

        if (taskHighlightData) {
            spotFixRemoveHighlights();
            spotFixHighlightElements([taskHighlightData], this)
            this.positionWidgetContainer();
        }

        hideContainersSpinner(false);
    }

    /**
     * Load the template
     *
     * @param templateName
     * @param variables
     * @return {string}
     * @ToDo have to refactor templates loaded method: need to be templates included into the bundle
     *
     */
    loadTemplate(templateName, variables = {}) {
        const rawTemplate = SpotFixTemplatesLoader.getTemplateCode(templateName);
        let template = rawTemplate;

        for (const [key, value] of Object.entries(variables)) {
            const placeholder = `{{${key}}}`;
            let replacement;

            // 1) For attributes we MUST use escapeHtml!
            // 2) Only for HTML inserts we must clean data by ksesFilter
            // Check if placeholder is used in an attribute context
            if (this.isPlaceholderInAttribute(templateName, rawTemplate, placeholder)) {
                // For attributes, use escapeHtml to prevent XSS
                replacement = this.escapeHtml(String(value));
            } else if (!String(value).includes('<')) {
                replacement = String(value);
            } else {
                // For HTML content, use ksesFilter to sanitize HTML
                replacement = ksesFilter(String(value), {template: templateName, imgFilter: true});
            }

            template = template.replaceAll(placeholder, replacement);
        }

        return ksesFilter(template, {template: templateName});
    }

    /**
     * Check if a placeholder is used inside an HTML attribute.
     * @param {string} templateName - The template name, used as the cache key
     * @param {string} template - The template string
     * @param {string} placeholder - The placeholder to check (e.g., "{{key}}")
     * @return {boolean} - True if placeholder is in an attribute context
     */
    isPlaceholderInAttribute(templateName, template, placeholder) {
        const cacheKey = templateName + '|' + placeholder;
        if (!this.placeholderInAttributeCache.has(cacheKey)) {
            this.placeholderInAttributeCache.set(cacheKey, this.checkPlaceholderInAttribute(template, placeholder));
        }
        return this.placeholderInAttributeCache.get(cacheKey);
    }

    /**
     * Check if a placeholder is used inside an HTML attribute (without caching)
     * @param {string} template - The template string
     * @param {string} placeholder - The placeholder to check (e.g., "{{key}}")
     * @return {boolean} - True if placeholder is in an attribute context
     */
    checkPlaceholderInAttribute(template, placeholder) {
        // Escape special regex characters in placeholder
        const escapedPlaceholder = placeholder.replace(/[{}]/g, '\\$&');

        // Pattern to match attribute="..." or attribute='...' containing the placeholder
        // This regex looks for: word characters (attribute name) = " or ' followed by content including the placeholder
        // Matches patterns like: src="{{key}}", class="{{key}}", style="{{key}}", etc.
        const attributePattern = new RegExp(
            `[\\w-]+\\s*=\\s*["'][^"']*${escapedPlaceholder}[^"']*["']`,
            'g'
        );

        // Check if placeholder appears in any attribute context
        // If it does, we'll use escapeHtml for all occurrences (safer approach)
        return attributePattern.test(template);
    }

    escapeHtml = (unsafe) => {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    };

    async getTaskCount() {
        if (!spotfixStorage.getItem('spotfix_session_id')) {
            return {};
        }

        const projectToken = this.params.projectToken;
        const sessionId = spotfixStorage.getItem('spotfix_session_id');

        const tasksCountLS = spotfixStorage.getItem('spotfix_tasks_count');

        let tasksCount;
        let tasks = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);

        if (!this.nonRequesting && !tasks.length && !wsSpotfix.isActive()) {
            await getTasksDoboard(projectToken, sessionId, this.params.accountId, this.params.projectId);
            tasks = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_TASKS);
        }

        storageSaveTasksCount(tasks);
        const filteredTasks = tasks.filter(task => {
            return task.taskMeta && task.taskStatus === 'ACTIVE';
        });
        tasksCount = filteredTasks.length;

        let notificationsCount = 0;

        if(!this.nonRequesting) {
            const activeTasksIds = filteredTasks.map(item => item.taskId);
            notificationsCount = await getNotificationsDoboard(this.params.projectToken, sessionId, this.params.accountId, this.params.projectId);
            notificationsCount = [...new Map(notificationsCount.map((item) => [item.task_id, item])).values()];
            notificationsCount = notificationsCount.filter((item) => activeTasksIds.includes(item.task_id)).length;
            spotfixStorage.setItem('spotfix-tasks-notifications-count', `${notificationsCount}`);
        } else {
            notificationsCount = spotfixStorage.getItem('spotfix-tasks-notifications-count');
        }

        const taskCountElement = document.getElementById('doboard_task_widget-task_count');
        if ( taskCountElement && +notificationsCount ) {
            taskCountElement.innerText = ksesFilter(notificationsCount);
            taskCountElement.classList.remove('hidden');
            if (spotfixStorage.getItem('horizontalPosition') === 'left' || window.SpotfixWidgetConfig?.horizontalPosition === 'left') taskCountElement.style.left = '10px';
        }
    }

    /**
     * Bind events to the widget
     */
    /*bindEvents() {
        this.submitButton.addEventListener('click', () => this.submitTask());
    }*/

    /**
     * Submit the task
     */
    async submitTask(taskDetails) {
        if (!spotfixStorage.getItem('spotfix_session_id')) {
            await registerUser(taskDetails)(this.registrationShowMessage);
            if ( taskDetails.userPassword && ! spotfixStorage.getItem('spotfix_session_id') ) {
                await loginUser(taskDetails)(this.registrationShowMessage);
                checkLogInOutButtonsVisible();
            }
        }

        const sessionId = spotfixStorage.getItem('spotfix_session_id');

        if ( ! sessionId ) {
            // @ToDo move this return in register block code
            return {needToLogin: true};
        }
        return await handleCreateTask(sessionId, taskDetails);
    }

    /**
     * Hide the widget
     */
    hide() {
        spotFixRemoveHighlights();
        this.createWidgetElement('wrap');
    }

    wrapElementWithSpotfixHighlight(element) {
        const newElement = element.cloneNode();
        const wrapper = document.createElement('span');
        wrapper.className = 'doboard_task_widget-text_selection image-highlight';

        element.insertAdjacentElement('beforebegin', wrapper);
        wrapper.appendChild(newElement);

        return wrapper;
    }

    /**
     * Get task spot data for highlighting.
     * @param {string|int} taskIdToSearch
     * @returns {object|null}
     */
    getTaskHighlightData(taskIdToSearch) {
        const currentTaskData = this.allTasksData.find((element) => element.taskId.toString() === taskIdToSearch.toString());
        if (currentTaskData && currentTaskData.taskMeta !== undefined) {
            let currentTaskSpotData = null;
            try {
                currentTaskSpotData = JSON.parse(currentTaskData.taskMeta);
            } catch (error) {
                currentTaskSpotData = null;
            }
            if (currentTaskSpotData !== null && typeof currentTaskSpotData === 'object') {
                return currentTaskSpotData;
            }
        }
        return null;
    }

    bindWidgetInputsInteractive() {
        // Customising placeholders
        const inputs = document.querySelectorAll('.doboard_task_widget-field');
        inputs.forEach(input => {
            if (input.value) {
                input.classList.add('has-value');
            }

            input.addEventListener('input', () => {
                if (input.value) {
                    input.classList.add('has-value');
                } else {
                    input.classList.remove('has-value');
                }
            });

            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.classList.remove('has-value');
                }
            });
        });

        window.addEventListener('scroll', this.handleScroll.bind(this));
        window.addEventListener('resize', this.handleResize.bind(this));
    }

    registrationShowMessage(messageText, type = 'error', noTitle) {
        const titleSpan = document.getElementById('doboard_task_widget-error_message-header');
        const messageDiv = document.getElementById('doboard_task_widget-error_message');
        const messageWrap = document.querySelector('.doboard_task_widget-message-wrapper');

        if (typeof messageText === 'string' && messageDiv !== null && messageWrap !== null) {
            messageDiv.innerText = ksesFilter(messageText);
            messageWrap.classList.remove('hidden');
            messageDiv.classList.remove('doboard_task_widget-notice_message', 'doboard_task_widget-error_message');
            if (type === 'notice') {
                titleSpan.innerText = ksesFilter('');
                messageWrap.classList.add('doboard_task_widget-notice_message');
                messageDiv.style.color = '#2a5db0';
            } else {
                if(!noTitle) {
                    titleSpan.innerText = ksesFilter('Registration error');
                }
                messageWrap.classList.add('doboard_task_widget-error_message');
                messageDiv.style.color = 'red';
            }
        }
    }

    positionWidgetContainer() {
        const selection = document.querySelector('.doboard_task_widget-text_selection');
        const widget = document.querySelector('.doboard_task_widget')
        const widgetCreateIssue = document.querySelector('.doboard_task_widget-content.doboard_task_widget-create_issue')
        const widgetConcreteIssue = document.querySelector('.doboard_task_widget-concrete_issues-container')
        if ( ! ( ( widgetCreateIssue || widgetConcreteIssue ) && selection ) ) {
            // Skip if the widget is closed or highlight not exist
            return;
        }

        const scrollY = window.scrollY;
        const viewportHeight = window.innerHeight;

        const selectionAbsoluteTop = selection.getBoundingClientRect().top + scrollY;

        const widgetHeight = widget.offsetHeight;

        let top;

        // Check selection position
        if (selectionAbsoluteTop - scrollY < 0) {
            // 1) The selection is above the viewport - stuck the widget on the top
            top = 10;
        } else if (selectionAbsoluteTop - scrollY > viewportHeight) {
            // 2) The selection is below the viewport - stuck the widget on the bottom
            top = viewportHeight - widgetHeight - 10;
        } else {
            // 3) The selection is on viewport - the widget aligned against the selection
            top = selectionAbsoluteTop - scrollY
            if ( selectionAbsoluteTop - scrollY > viewportHeight - widgetHeight ) {
                // 3.1) The selection is on viewport but is below than widget height - stuck the widget on the bottom
                top = viewportHeight - widgetHeight - 10;
            }
        }

        if(widget) {
            widget.style.top = `${top}px`;
            widget.style.bottom = 'auto';
        }
    }

    handleScroll() {
        clearTimeout(this.scrollTimeout);
        this.scrollTimeout = setTimeout(() => {
            this.positionWidgetContainer();
        }, 10);
    }

    handleResize() {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.positionWidgetContainer();
        }, 100);
    }

    /**
     * Check nodePath, selectedData against page source and return is the provided nodePath is correct and can be highlighted
     * @param taskData
     * @return {boolean}
     */
    isSpotHaveToBeHighlighted(taskData) {
        return true;
    }

    sanitizeNodePath(nodePath) {
        let str = Array.isArray(nodePath) ? JSON.stringify(nodePath) : String(nodePath);
        // Allow only digits, commas, spaces, and square brackets
        if (/^[\[\]0-9,\s]*$/.test(str)) {
            return str;
        }
        return '';
    }

    /**
     * Check if file is an image based on extension
     * @param {string} filename - The filename to check
     * @return {boolean}
     */
    isImageFile(filename) {
        if (!filename) return false;
        const ext = filename.split('.').pop().toLowerCase();
        const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg', 'ico'];
        return imageExtensions.includes(ext);
    }

    isTextFile(filename) {
        if (!filename) return false;
        const ext = filename.split('.').pop().toLowerCase();
        const textExtensions = [
            'js', 'ts', 'json', 'json5', 'yaml', 'yml', 'xml', 'md', 'toml',
            'csv', 'html', 'css', 'scss', 'less', 'hbs', 'twig', 'php', 'py',
            'java', 'c', 'cpp', 'cs', 'rb', 'rs', 'swift', 'kt', 'pl', 'r',
            'lua', 'dockerfile', 'nginx', 'ini', 'bat', 'ps1', 'makefile',
            'diff', 'tex', 'log', 'txt'
        ];
        return textExtensions.includes(ext);
    }

    getAceMode(filename) {
        if (!filename) return 'text';
        const ext = filename.split('.').pop().toLowerCase();
        switch (ext) {
        case 'js': return 'javascript';
        case 'ts': return 'typescript';
        case 'yaml': case 'yml': return 'yaml';
        case 'md': return 'markdown';
        case 'c': case 'cpp': return 'c_cpp';
        case 'cs': return 'csharp';
        case 'rb': return 'ruby';
        case 'rs': return 'rust';
        case 'kt': return 'kotlin';
        case 'pl': return 'perl';
        case 'bat': return 'batchfile';
        case 'ps1': return 'powershell';
        case 'tex': return 'latex';
        case 'log': case 'txt': return 'text';
        default: return ext;
        }
    }

    async loadAceEditor() {
        if (window.ace) return Promise.resolve();
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/ace/1.32.3/ace.js";
            script.onload = () => {
                window.ace.config.set('basePath', 'https://cdnjs.cloudflare.com/ajax/libs/ace/1.32.3/');
                resolve();
            };
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    async showTextLightbox(fileUrl, fileName = 'file.txt') {
        this.hideImageLightbox();

        let fileContent = "Loading...";
        try {
            const response = await fetch(fileUrl);
            if (response.ok) {
                fileContent = await response.text();
            } else {
                fileContent = "Failed to load file.";
            }
        } catch (e) {
            fileContent = "Error fetching file.";
        }

        const closeIconSrc = this.srcVariables.buttonCloseScreen;

        const lightboxHTML = `
            <div id="doboard_task_widget-lightbox" class="doboard_task_widget-lightbox-text active">
                <div class="doboard_task_widget-lightbox-text-overlay"></div>
                
                <div class="doboard_task_widget-lightbox-text-wrapper">
                    <button class="doboard_task_widget-lightbox-text-close">
                        <img src="${closeIconSrc}" alt="Close" />
                    </button>
                    
                    <div class="doboard_task_widget-lightbox-text-content">
                        <div class="doboard_task_widget-lightbox-text-header">
                            ${this.escapeHtml(fileName)}
                        </div>
                        
                        <div id="ace-editor-container" class="doboard_task_widget-lightbox-text-editor"></div>
                    </div>
                </div>
            </div>
        `;

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = lightboxHTML;
        const lightbox = tempDiv.firstElementChild;
        document.body.appendChild(lightbox);

        const closeBtn = lightbox.querySelector('.doboard_task_widget-lightbox-text-close');
        const overlay = lightbox.querySelector('.doboard_task_widget-lightbox-text-overlay');

        const escHandler = (e) => {
            if (e.key === 'Escape') {
                closeHandler();
            }
        };
        const closeHandler = () => {
            this.hideImageLightbox();
            document.removeEventListener('keydown', escHandler);
        };
        if (closeBtn) {
            closeBtn.addEventListener('click', closeHandler);
        }
        if (overlay) {
            overlay.addEventListener('click', closeHandler);
        }
        document.addEventListener('keydown', escHandler);

        await this.loadAceEditor();

        if (window.ace) {
            const editor = window.ace.edit("ace-editor-container");
            editor.setTheme("ace/theme/github");
            const mode = this.getAceMode(fileName);
            editor.session.setMode("ace/mode/" + mode);
            editor.setValue(fileContent, -1);
            editor.setReadOnly(true);
            editor.setShowPrintMargin(false);
        } else {
            const container = document.getElementById('ace-editor-container');
            container.style.overflow = 'auto';
            container.style.padding = '16px';
            container.style.fontFamily = 'monospace';
            container.style.whiteSpace = 'pre-wrap';
            container.innerText = fileContent;
        }
    }

    /**
     * Show image in lightbox
     * @param {string} imageUrl - The image URL to show
     * @param {string} imageAlt - The image alt text
     */
    showImageLightbox(imageUrl, imageAlt = '') {
        // Remove existing lightbox if any
        this.hideImageLightbox();

        // Create lightbox
        const lightboxHTML = this.loadTemplate('imageLightbox', {
            imageUrl: imageUrl,
            imageAlt: imageAlt || 'Image',
            buttonCloseScreen: SpotFixSVGLoader.getAsDataURI('buttonCloseScreen')
        });

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = lightboxHTML;
        const lightbox = tempDiv.firstElementChild;

        document.body.appendChild(lightbox);

        // Force reflow then add active class for animation
        lightbox.offsetHeight;
        lightbox.classList.add('active');

        // Bind close events
        const closeBtn = lightbox.querySelector('.doboard_task_widget-lightbox-close');
        const overlay = lightbox.querySelector('.doboard_task_widget-lightbox-overlay');

        const closeHandler = () => this.hideImageLightbox();

        if (closeBtn) closeBtn.addEventListener('click', closeHandler);
        if (overlay) overlay.addEventListener('click', closeHandler);

        // Close on Escape key
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                this.hideImageLightbox();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }

    /**
     * Hide image lightbox
     */
    hideImageLightbox() {
        const lightbox = document.getElementById('doboard_task_widget-lightbox');
        if (lightbox) {
            lightbox.classList.remove('active');
            setTimeout(() => {
                lightbox.remove();
            }, 300);
        }
    }

    /**
     * Bind click events to attachments - images show lightbox, other files download
     */
    bindImageAttachmentClicks() {
        const allAttachments = document.querySelectorAll('.doboard_task_widget-attachment_item');
        allAttachments.forEach(item => {
            const newItem = item.cloneNode(true);
            item.parentNode.replaceChild(newItem, item);

            newItem.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const fileUrl = newItem.getAttribute('data-attachment-url');
                const fileName = newItem.querySelector('.doboard_task_widget-attachment_filename')?.textContent || 'file';

                const isImage = newItem.classList.contains('image-attachment');
                const isText = newItem.classList.contains('text-attachment');

                if (isImage && fileUrl) {
                    this.showImageLightbox(fileUrl, fileName);
                } else if (isText && fileUrl) {
                    this.showTextLightbox(fileUrl, fileName);
                } else if (fileUrl) {
                    this.downloadFile(fileUrl, fileName);
                }
            });
        });
    }

    /**
     * Download a file
     * @param {string} fileUrl - The file URL to download
     * @param {string} fileName - The file name
     */
    downloadFile(fileUrl, fileName) {
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    /**
     * Set user menu data with current user information
     */
    async setUserMenuData() {
        const params = this.params;

        // Get user data
        let userData = null;
        if (spotfixStorage.getItem('spotfix_session_id')) {
            try {
                userData = await getUserDetails(params);
            } catch (error) {
                console.error('Error fetching user details:', error);
            }
        }

        // Update user menu header
        const userNameElement = document.querySelector('.doboard_task_widget-user_menu-header span[style*="font-size: 16px"]');
        const emailElement = document.querySelector('.doboard_task_widget-user_menu-header span[style*="font-size: 12px"]');
        const avatarElement = document.querySelector('.doboard_task_widget-user_menu-header-avatar');

        if (userNameElement) {
            if (userData && userData.name) {
                userNameElement.innerText = userData.name;
            } else {
                userNameElement.innerText = 'Guest';
            }
        }

        if (emailElement) {
            if (userData && userData.email) {
                emailElement.innerText = userData.email;
            } else {
                const email = getSpotfixEmail() || '';
                emailElement.innerText = email.includes('spotfix_') ? '' : email;
            }
        }

        if (avatarElement) {
            if (userData && userData.avatar && userData.avatar.s) {
                avatarElement.src = userData.avatar.s;
            } else {
                // Reset to default avatar or remove src
                avatarElement.src = '';
            }
        }
    }
}

var spotFixShowDelayTimeout = null;
let spotFixLastHandledSelectionRange = null;
const SPOTFIX_DEBUG = false;
const SPOTFIX_SHOW_DELAY = 1000;
const SPOTFIX_WIDGET_WATCH_INTERVAL = 1000;
let spotFixWidgetContainer = null;


if( document.readyState !== 'loading' ) {
    document.addEventListener('spotFixLoaded', spotFixInit);
} else {
    document.addEventListener('DOMContentLoaded', spotFixInit);
}

window.addEventListener('dblclick', (event) => {

    const selection = window.getSelection();
    const selectedData = spotFixGetSelectedData(selection);

    if (!document.querySelector('.doboard_task_widget-container') && !selectedData && +spotfixStorage.getItem('spofix-screen-dblckick')) {
        window.getSelection().removeAllRanges();
        new CleanTalkWidgetDoboard({}, 'all_issues')
    }
});

let lastProcessedHash = null;
function checkUrl() {
    const currentUrl = window.location.href;
    const regex = /#spotfix_(?:comment_(\d+)_(\d+)|(\d+)(?!\w))/;
    const match = currentUrl.match(regex);

    if (match) {
        const currentHash = match[0];

        if (currentHash === lastProcessedHash) {
            return;
        }

        lastProcessedHash = currentHash;

        if (match[3]) {
            new CleanTalkWidgetDoboard({}, 'concrete_issue', null, {taskId: Number(match[3])});
        } else {
            new CleanTalkWidgetDoboard({}, 'concrete_issue', null, {taskId: Number(match[1]), commentId: Number(match[2])});
        }
    } else {
        lastProcessedHash = null;
    }
}

window.addEventListener('hashchange', checkUrl);
window.addEventListener('popstate', checkUrl);

function spotFixInit() {
    storageResetLegacyWidgetHiddenState();
    spotfixIndexedDB.init();
    wsSpotfix.connect();
    wsSpotfix.subscribe();
    new SpotFixSourcesLoader();
    new CleanTalkWidgetDoboard({}, 'wrap');
    setInterval(spotFixRestoreDetachedWidget, SPOTFIX_WIDGET_WATCH_INTERVAL);
    if(!spotfixStorage.getItem('spotfix_session_id')) {
        loadBotDetector();
    }

    const projectToken = spotfixStorage.getItem('spotfix_project_token');
    const accountId = spotfixStorage.getItem('spotfix_company_id');
    if (projectToken && accountId) {
        getProjectDoboard(projectToken, accountId)
            .then(result => {
                if (result && result?.projects && result?.projects[0]) {
                    spotfixStorage.setItem('spotfix_license_status', result.account_status);
                    const project = result?.projects[0];

                    if (project?.require_full_registration !== undefined) {
                        spotfixStorage.setItem('spotfix_require_full_registration', project?.require_full_registration);
                    }
                }
            })
            .catch(err => console.error('project_get error:', err));
    }

    checkUrl();

}

function spotFixRestoreDetachedWidget() {
    if (!spotFixWidgetContainer) {
        return;
    }
    if (!spotFixWidgetContainer.isConnected) {
        document.body.appendChild(spotFixWidgetContainer);
    }
    if (!document.getElementById('spotfix_css')) {
        new SpotFixSourcesLoader();
    }
}

function loadBotDetector() {

    const detector = document.querySelectorAll('script[src*="ct-bot-detector-wrapper.js"]');
    if (detector.length > 0 || document.getElementById('ct-bot-detector-script')) {
        return;
    }

    const script = document.createElement('script');
    script.src = 'https://fd.cleantalk.org/ct-bot-detector-wrapper.js';
    script.async = true;
    script.id = 'ct-bot-detector-script';
    document.head.appendChild(script);
}

// TinyMCE is now loaded inside iframes by SpotFixMceIframe class
// The loadTinyMCE function has been removed as TinyMCE loads inside each iframe

document.addEventListener('selectionchange', function(e) {
    // Do not run widget for non-document events (i.e. inputs focused)

    if (e.target !== document) {
        return;
    }

    const isWrapReviewWidgetExists = !!(document.getElementsByClassName('wrap_review')[0]);
    const sel = document.getSelection();

    if (!sel || sel.toString() === '') {
        spotFixLastHandledSelectionRange = null;
    }

    if ((!sel || sel.toString() === "") && isWrapReviewWidgetExists) {
        new CleanTalkWidgetDoboard({}, 'wrap')
        return;
    }

    if (spotFixShowDelayTimeout) {
        clearTimeout(spotFixShowDelayTimeout);
    }

    spotFixShowDelayTimeout = setTimeout(() => {
        const selection = window.getSelection();
        if (
            selection.type === 'Range'
        ) {
            // Check if selection is inside the widget
            let anchorNode = selection.anchorNode;
            let focusNode = selection.focusNode;
            if (spotFixIsInsideWidget(anchorNode) || spotFixIsInsideWidget(focusNode)) {
                return;
            }
            if (spotFixIsLastHandledSelection(selection)) {
                return;
            }
            const selectedData = spotFixGetSelectedData(selection);

             if ( selectedData ) {
                spotFixLastHandledSelectionRange = selection.getRangeAt(0).cloneRange();
                // spotFixOpenWidget(selectedData, 'create_issue');
                 const timer = setTimeout(() => {
                     clearTimeout(timer);
                     spotFixOpenWidget(selectedData, 'wrap');
                 }, 3000);
                 spotFixOpenWidget(selectedData, 'wrap_review', timer);
            }
        }
    }, SPOTFIX_SHOW_DELAY);
});


/**
 * @param {Selection} selection
 * @return {boolean}
 */
function spotFixIsLastHandledSelection(selection) {
    if (!spotFixLastHandledSelectionRange || selection.rangeCount !== 1) {
        return false;
    }
    const range = selection.getRangeAt(0);
    try {
        return range.compareBoundaryPoints(Range.START_TO_START, spotFixLastHandledSelectionRange) === 0 &&
            range.compareBoundaryPoints(Range.END_TO_END, spotFixLastHandledSelectionRange) === 0;
    } catch (e) {
        return false;
    }
}

/**
 * Shows the spot fix widget.
 */
function spotFixShowWidget() {
    new CleanTalkWidgetDoboard(null, 'create_issue');
}

/**
 * Check if a node is inside the task widget.
 * @param {*} node
 * @returns {boolean}
 */
function spotFixIsInsideWidget(node) {
    if (!node) return false;
    let el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    while (el) {
        if (el.classList && (el.classList.contains('doboard_task_widget') ||
            el.classList.contains('spotfix-image-editor'))) {
            return true;
        }
        el = el.parentElement;
    }
    return false;
}

/**
 * Open the widget to create a task.
 * @param {*} selectedData
 * @param {*} type
 */
function spotFixOpenWidget(selectedData, type, timerToOpenWrap) {
    if (selectedData) {
        new CleanTalkWidgetDoboard(selectedData, type, timerToOpenWrap);
    }
}

/**
 * Write message into the console.
 *
 * @param {string} message
 */
function spotFixDebugLog(message) {
    if ( SPOTFIX_DEBUG ) {
        console.log(message);
    }
}

function hideContainersSpinner() {
    const spinners = document.getElementsByClassName('doboard_task_widget-spinner_wrapper_for_containers');
    if (spinners.length > 0) {
        for (let i = 0; i < spinners.length ; i++) {
            spinners[i].style.display = 'none';
        }
    }

    const taskWidgetUrl = document.getElementsByClassName('spotfix_doboard_task_widget_url');
    if (taskWidgetUrl.length > 0) {
        for (let i = 0; i < taskWidgetUrl.length ; i++) {
            taskWidgetUrl[i].style.display = 'block';
        }
    }
    const containerClassesToShow = ['doboard_task_widget-all_issues-container', 'doboard_task_widget-concrete_issues-container'];
    for (let i = 0; i < containerClassesToShow.length ; i++) {
        const containers = document.getElementsByClassName(containerClassesToShow[i]);
        if (containers.length > 0) {
            for (let i = 0; i < containers.length ; i++) {
                containers[i].style.display = 'flex';
                containers[i].style.flexDirection = 'column';
            }
        }
    }
}

function getTaskFullDetails(tasksDetails, taskId) {
    const comments = tasksDetails.comments.filter(comment => {
        return comment?.taskId?.toString() === taskId?.toString()
    });
    const users = tasksDetails.users;
    const attachments = tasksDetails.attachments || [];
    // Last comment
    let lastComment = comments.length > 0 ? comments[0] : null;
    // Author of the last comment
    let author = null;
    if (lastComment && users && users.length > 0) {
        author = users.find(u => String(u.user_id) === String(lastComment.userId));
    }
    // Format date
    let date = '', time = '';
    if (lastComment) {
        const dt = formatDate(lastComment.commentDate);
        date = dt.date;
    }
    // Get the avatar and the name through separate functions
    let avatarSrc = getAvatarSrc(author);
    let authorName = getAuthorName(author);

    return {
        taskId: taskId,
        taskAuthorAvatarImgSrc: avatarSrc,
        taskAuthorName: authorName,
        task_type: tasksDetails.task_type,
        lastMessageText: lastComment ? lastComment.commentBody : 'No messages yet',
        issueTitle: comments.length > 0 ? comments[0].issueTitle : 'No Title',
        issueComments: comments
            .sort((a, b) => {
                return new Date(a.commentDate) - new Date(b.commentDate);
            })
            .map(comment => {
                const {date, time} = formatDate(comment.commentDate);
                let author = null;
                if (users && users.length > 0) {
                    author = users.find(u => String(u.user_id) === String(comment.userId));
                }
                // Get attachments for this comment
                const commentAttachments = attachments
                    .filter(att => String(att.commentId) === String(comment.commentId))
                    .sort((a, b) => (a.attachmentOrder || 0) - (b.attachmentOrder || 0));

                return {
                    commentAuthorAvatarSrc: getAvatarSrc(author),
                    commentAuthorName: getAuthorName(author),
                    commentBody: comment.commentBody,
                    commentDate: date,
                    commentId: comment.commentId,
                    commentTime: time,
                    commentUserId: comment.userId || 'Unknown User',
                    commentAttachments: commentAttachments,
                };
            })
    };
}

function getAvatarData(authorDetails) {
    let avatarStyle;
    let avatarCSSClass;
    let taskAuthorInitials =
        authorDetails.taskAuthorName && authorDetails.taskAuthorName != 'Anonymous'
            ? authorDetails.taskAuthorName.trim().charAt(0).toUpperCase()
            : null;
    let initialsClass = 'doboard_task_widget-avatar-initials';
    if (authorDetails.taskAuthorAvatarImgSrc === null && taskAuthorInitials !== null) {
        avatarStyle = 'display: flex;background-color: #f8de7e;justify-content: center;align-items: center;';
        avatarCSSClass = 'doboard_task_widget-avatar_container';
    }
    if (authorDetails.taskAuthorAvatarImgSrc === null && taskAuthorInitials === null) {
        avatarStyle = `background-image:url(\'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAE9GlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4wLWMwMDAgNzkuMTcxYzI3ZmFiLCAyMDIyLzA4LzE2LTIyOjM1OjQxICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgMjQuMCAoTWFjaW50b3NoKSIgeG1wOkNyZWF0ZURhdGU9IjIwMjQtMDQtMTBUMTk6MDg6MDkrMDU6MDAiIHhtcDpNb2RpZnlEYXRlPSIyMDI0LTA0LTEwVDE5OjIxOjA4KzA1OjAwIiB4bXA6TWV0YWRhdGFEYXRlPSIyMDI0LTA0LTEwVDE5OjIxOjA4KzA1OjAwIiBkYzpmb3JtYXQ9ImltYWdlL3BuZyIgcGhvdG9zaG9wOkNvbG9yTW9kZT0iMyIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDoxNWRjOWI0Yy04ZWVmLTRkNTEtYmE0MS1kOTkzZTZmNjNmMTIiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6MTVkYzliNGMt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');`;
        avatarCSSClass = 'doboard_task_widget-avatar_container';
        initialsClass += ' doboard_task_widget-hidden_element';
    }
    if (authorDetails.taskAuthorAvatarImgSrc !== null) {
        avatarStyle = `background-image:url(\'${authorDetails.taskAuthorAvatarImgSrc}\');`;
        avatarCSSClass = 'doboard_task_widget-avatar_container';
        initialsClass = 'doboard_task_widget-hidden_element';
    }
    return {
        avatarStyle: avatarStyle,
        avatarCSSClass: avatarCSSClass,
        taskAuthorInitials: taskAuthorInitials,
        initialsClass: initialsClass
    }
}

/**
 * Return first found updated task ID or false if no tasks were updated
 * @param allTasksData
 * @returns {string[]|false}
 */
function isAnyTaskUpdated(allTasksData) {
    let result = false;

    const updatedtasksIDS = [];

    for (let i = 0; i < allTasksData.length; i++) {
        const currentStateOfTask = allTasksData[i];
        const issuerId = spotfixStorage.getItem('spotfix_user_id');
        if (
            currentStateOfTask.taskId &&
            currentStateOfTask.taskLastUpdate &&
            currentStateOfTask?.taskCreatorTaskUser?.toString() === issuerId?.toString()
        ) {
            result = storageCheckTaskUpdate(currentStateOfTask.taskId, currentStateOfTask.taskLastUpdate);
            if (result) {
                updatedtasksIDS.push(currentStateOfTask.taskId.toString());
            }
        }
    }

    return updatedtasksIDS.length === 0 ? false : updatedtasksIDS;
}

/**
 * Check if any of the tasks has updates from site owner (not from the current user and not anonymous)
 * @returns {Promise<boolean>}
 */
async function checkIfTasksHasSiteOwnerUpdates(allTasksData, params) {
    const updatedTaskIDs = isAnyTaskUpdated(allTasksData);
    let result = false;
    if (!updatedTaskIDs) {
        return false;
    }
    for (let i = 0; i < updatedTaskIDs.length; i++) {
        const updatedTaskId = updatedTaskIDs[i];
        if (typeof updatedTaskId === 'string') {
            const updatedTaskData =  await getTasksFullDetails(params, [updatedTaskId]);
            if (updatedTaskData.comments) {
                const lastMessage = updatedTaskData.comments[0];
                if (
                    lastMessage.commentUserId !== undefined &&
                    lastMessage.commentUserId !== spotfixStorage.getItem('spotfix_user_id') &&
                    lastMessage.commentAuthorName !== 'Anonymous'
                ) {
                    storageAddUnreadUpdateForTaskID(updatedTaskId);
                    result = true;
                }
            }
        }
    }
    return result;
}

/**
 * Check if the selection is correct - do not allow to select all page, or several different nesting nodes, or something else
 * @param selection
 * @return {boolean}
 */
function isSelectionCorrect(selection) {
    return true;
}

/**
 * Sanitize HTML
 * @param {*} html
 * @param {*} options
 * @returns
 */
function ksesFilter(html, options = false) {
    let allowedTags = {
        a: true,
        b: true,
        i: true,
        strong: true,
        em: true,
        ul: true,
        ol: true,
        li: true,
        p: true,
        s: true,
        br: true,
        span: true,
        blockquote: true,
        pre: true,
        div: true,
        img: true,
        input: true,
        label: true,
        textarea: true,
        button: true,
        blockquote: true,
        pre: true,
        details: true,
        summary: true,
    };
    let allowedAttrs = {
        a: ['href', 'title', 'target', 'rel', 'style', 'class'],
        span: ['style', 'class', 'id', 'title'],
        p: ['style', 'class'],
        div: ['style', 'class', 'id', 'data-node-path', 'data-task-id', 'data-attachment-url', 'data-is-image'],
        img: ['src', 'alt', 'title', 'class', 'style', 'width', 'height'],
        input: ['type', 'class', 'style', 'id', 'multiple', 'accept', 'value'],
        label: ['for', 'class', 'style'],
        textarea: ['class', 'id', 'style', 'rows', 'cols', 'readonly', 'required', 'name'],
        button: ['type', 'class', 'style', 'id'],
        details: ['class', 'style', 'open'],
        summary: ['class', 'style'],
    };

    if (options && options.template === 'list_issues') {
        allowedTags = { ...allowedTags, br: false };
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    function clean(node) {
        if (node.nodeType === Node.ELEMENT_NODE) {
            const tag = node.tagName.toLowerCase();

            if (options) {
                if (!allowedTags[tag]) {
                    if (tag === 'img' && options.template === 'list_issues' && options.imgFilter) {
                        const src = node.getAttribute('src') || '';
                        const alt = node.getAttribute('alt') || '[image]';
                        const link = doc.createElement('a');
                        link.href = src;
                        link.target = '_blank';
                        link.textContent = alt;
                        node.parentNode.insertBefore(link, node);
                    }
                    node.remove();
                    return;
                }
            }

            [...node.attributes].forEach(attr => {
                const attrName = attr.name.toLowerCase();
                if (!allowedAttrs[tag]?.includes(attrName) ||
                    attrName.startsWith('on') || // Remove event handlers
                    attr.value.toLowerCase().includes('javascript:')) {
                    node.removeAttribute(attr.name);
                }
            });
        }
        [...node.childNodes].forEach(clean);
    }
    [...doc.body.childNodes].forEach(clean);
    return doc.body.innerHTML;
}

/**
 * SELECTION will be grouped into three types:
 * 1 - Simple text within a single tag
 * 2 - Image tags
 * 3 - Any tag containing nested content
 * Each type will be processed differently.
 */
const SPOTFIX_SELECTION_TYPE_TEXT = 'text';
const SPOTFIX_SELECTION_TYPE_IMG = 'image';
const SPOTFIX_SELECTION_TYPE_ELEMENT = 'element';

/**
 * Determines the type of selection
 * @param {Selection} selection - The DOM Selection object
 * @returns {string|null} Selection type
 */
function spotFixGetSelectionType(selection) {
    const range = selection.getRangeAt(0);
    const commonAncestor = range.commonAncestorContainer;

    // Case 1: Image selection
    if (spotFixGetSelectedImage(selection)) {
        return SPOTFIX_SELECTION_TYPE_IMG;
    }

    // Case 2: Element with nested content
    if (commonAncestor.nodeType === Node.ELEMENT_NODE &&
        commonAncestor.childNodes.length > 1 &&
        range.toString().trim() === '' &&
        range.startContainer === range.endContainer &&
        range.startContainer.nodeType === Node.ELEMENT_NODE) {
        return SPOTFIX_SELECTION_TYPE_ELEMENT;
    }

    // Case 3: Simple text
    const hasTextContent = range.toString().trim().length > 0;
    const isTextNode = commonAncestor.nodeType === Node.TEXT_NODE;
    const isCollapsed = range.collapsed;

    if (hasTextContent && (isTextNode || !isCollapsed)) {
        return SPOTFIX_SELECTION_TYPE_TEXT;
    }

    return null;
}

/**
 * Extracts selection data from DOM Selection object
 * @param {Selection} selection - The DOM Selection object
 * @returns {Object|null} Selection data with text, positions, URL and node path OR null (nothing)
 */
function spotFixGetSelectedData(selection) {
    // Prechecks:
    // Selection not provided
    if (!selection) {spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection not provided`'); return null;  }
    // Range not provided
    if (selection.rangeCount === 0) { spotFixDebugLog('`spotFixGetSelectedData` skip by `Range not provided`'); return null; }
    // Several ranges provided
    if (selection.rangeCount > 1) { spotFixDebugLog('`spotFixGetSelectedData` skip by `Several ranges provided`'); return null; }

    const range = selection.getRangeAt(0);
    // Selection must be within a single DOM element.
    const commonNode = range.commonAncestorContainer;
    const commonElement = commonNode.nodeType === Node.ELEMENT_NODE ? commonNode : commonNode.parentElement;
    if (commonElement === document.body && range.startContainer !== range.endContainer) {
        spotFixDebugLog('`spotFixGetSelectedData` skip: Selection is too broad');
        return null;
    }

    // if (range.startContainer !== range.endContainer) { spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection within several tags nodes`'); return null; }

    // FIRST - check selection type
    const selectionType = spotFixGetSelectionType(selection);

    // Selection type not determined
    if (!selectionType) { spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection type not determined`'); return null; }

    // SECOND - generate selectedData for each selectionType
    let selectedText = '';
    let startSelectPosition = 0;
    let endSelectPosition = 0;
    let nodePath = '';
    let imageUrl = '';

    switch (selectionType) {
        case SPOTFIX_SELECTION_TYPE_TEXT:
            if (range.toString().trim().length === 0) {
                spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection text is empty`');
                return null;
            }
            const commonNodeElement = commonNode.nodeType === Node.ELEMENT_NODE ? commonNode : commonNode.parentElement;
            selectedText = range.toString();
            startSelectPosition = range.startOffset;
            endSelectPosition = range.endOffset;
            if ( startSelectPosition === 0 && selectedText.length > endSelectPosition ) {
                endSelectPosition = selectedText.length;
            }
            nodePath = spotFixCalculateNodePath(commonNodeElement);
            break;

        case SPOTFIX_SELECTION_TYPE_IMG:
            const imgElement = range.startContainer;
            const selectedImage = spotFixGetSelectedImage(selection);
            selectedText = `Image (${selectedImage.alt ? selectedImage.alt : 'no description'})`;
            nodePath = spotFixCalculateNodePath(selectedImage);
            // For images, positions represent the image element position in parent
            startSelectPosition = Array.from(imgElement.parentNode.children).indexOf(imgElement);
            endSelectPosition = startSelectPosition + 1;
            break;

        case SPOTFIX_SELECTION_TYPE_ELEMENT:
            const element = commonNode.nodeType === Node.ELEMENT_NODE ? commonNode : commonNode.parentElement;
            if (element.childNodes.length <= 1) {
                spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection have not inner data`');
                return null;
            }
            selectedText = element.textContent || '';
            nodePath = spotFixCalculateNodePath(element);
            // For elements, positions represent the element's position in parent
            startSelectPosition = Array.from(element.parentNode.children).indexOf(element);
            endSelectPosition = startSelectPosition + 1;
            break;
    }

    // Get page URL
    const pageURL = window.location.href;

    return {
        startSelectPosition,
        endSelectPosition,
        selectedText: selectedText.trim(),
        pageURL,
        nodePath,
        selectionType,
        imageUrl: selectionType === SPOTFIX_SELECTION_TYPE_IMG ? imageUrl : ''
    };
}

/**
 * Highlight elements.
 * @param {[object]} spotsToBeHighlighted
 * @param widgetInstance
 */
function spotFixHighlightElements(spotsToBeHighlighted, widgetInstance) {
    const currentUserId = spotfixStorage.getItem('spotfix_user_id');
    const highlightStatuses = spotfixStorage.getItem('spotfix_highlight_statuses');

    if (currentUserId && highlightStatuses) {
        const userHighlightStatuses = JSON.parse(highlightStatuses)[currentUserId];
        if (userHighlightStatuses) {
            spotsToBeHighlighted = spotsToBeHighlighted.filter((spot) => {
                if(userHighlightStatuses[spot?.taskId] === undefined) return true;
                return userHighlightStatuses[spot?.taskId];
            })
        }
    }

    if (spotsToBeHighlighted.length === 0) return;

    const elementsMap = new Map();

    // Grouping elements with validation
    spotsToBeHighlighted.forEach(spot => {
        // nodePath validating: is array
        if (!spot?.nodePath || !Array.isArray(spot?.nodePath)) {
            spotFixDebugLog('Invalid spot: missing or invalid nodePath: ' + spot);
            return;
        }

        // nodePath validating: is valid indexes list
        if (!this.spotFixIsValidNodePath(spot.nodePath)) {
            spotFixDebugLog('Invalid nodePath format: ' + spot.nodePath);
            return;
        }

        const element = spotFixRetrieveNodeFromPath(spot.nodePath);
        if (!element) {
            spotFixDebugLog('Element not found for path: ' + spot.nodePath);
            return;
        }

        if ( ! spot.selectionType ) {
            // @ToDo need to apply backward capability here
            // just `spot.selectionType = 'text';` is not able, this opens ability to unauthorized modify website content
            spotFixDebugLog('Selection type is not provided.');
            return;
        }

        // selectionType parameter validating
        if (
            spot.selectionType &&
            ![
                SPOTFIX_SELECTION_TYPE_TEXT,
                SPOTFIX_SELECTION_TYPE_IMG,
                SPOTFIX_SELECTION_TYPE_ELEMENT
            ].includes(spot.selectionType)
        ) {
            spotFixDebugLog('Invalid selection type: ' + spot.selectionType);
            return;
        }

        if (!elementsMap.has(element)) {
            elementsMap.set(element, []);
        }
        elementsMap.get(element).push(spot);
    });

    elementsMap.forEach((spots, element) => {
        const selectionType = spots[0].selectionType;

        // MAIN LOGIC: highlight for the different types
        switch (selectionType) {
        case 'image':
            this.spotFixHighlightImageElement(element);
            break;

        case 'element':
            this.spotFixHighlightNestedElement(element);
            break;

        case 'text':
            const uniqueSpot = [spots[0]];
            try {
                this.spotFixHighlightTextInElement(element, uniqueSpot, widgetInstance);
            } catch (e) {
            }
            break;

            default:
                spotFixDebugLog('Unknown selection type: ' + selectionType);
        }
    });
}

/**
 * Highlight image element by adding class
 * @param {Element} element
 */
function spotFixHighlightImageElement(element) {
    if (element.tagName !== 'IMG') {
        spotFixDebugLog('Expected IMG element for image highlight, got: ' + element.tagName);
        return;
    }
    element.classList.add('doboard_task_widget-image_selection');
}

/**
 * Highlight nested element by adding class
 * @param {Element} element
 */
function spotFixHighlightNestedElement(element) {
    element.classList.add('doboard_task_widget-element_selection');
}

/**
 * Highlight text in element with span wrapping
 * @param {Element} element
 * @param {Array} spots
 * @param widgetInstance
 */
function spotFixHighlightTextInElement(element, spots, widgetInstance) {
    if (!spots || spots.length === 0) return;

    const listTags = ['LI', 'OL', 'UL'];
    if (listTags.includes(element.tagName)) {
        const span = document.createElement('span');
        span.textContent = element.textContent;
        if (element.id) span.id = element.id;
        element.parentNode.replaceChild(span, element);
        element = span;
    }

    const originalText = element.textContent;
    const spotSelectedText = spots[0].selectedText;

    if (!spotSelectedText) {
        spotFixDebugLog('Provided metadata is invalid.');
        return;
    }

    const validRanges = [];

    spots.forEach(spot => {
        const startPos = parseInt(spot.startSelectPosition) || 0;
        const endPos = parseInt(spot.endSelectPosition) || 0;

        if (startPos < 0 || endPos > originalText.length || startPos > endPos) {
            spotFixDebugLog('Invalid text positions: ' + spot);
            return;
        }
        validRanges.push({ startPos, endPos });
    });

    if (validRanges.length === 0) return;

    validRanges.sort((a, b) => b.startPos - a.startPos);

    const minStart = validRanges[validRanges.length - 1].startPos;
    const maxEnd = validRanges[0].endPos;

    if (originalText.slice(minStart, maxEnd) !== spotSelectedText) {
        spotFixDebugLog('It is not allow to highlight element by provided metadata.');
        return;
    }

    let tooltipTitleText = spots[0].isFixed
        ? `This issue already fixed.`
        : `We are already working on this issue.`;

    const tooltipHtml = `
        <div class="doboard_task_widget-text_selection_tooltip_element">
            <span class="doboard_task_widget-text_selection_tooltip_icon"></span>
            <span>
                <div>${tooltipTitleText}</div>
                <div>You can see history <span class="doboard_task_widget-see-task doboard_task_widget-see-task__task-id-${spots[0].taskId}">Here</span></div>
            </span>
        </div>
    `;

    validRanges.forEach(rangeData => {
        const {startPos, endPos} = rangeData;
        const highlightWrapper = document.createElement('span');
        highlightWrapper.className = 'doboard_task_widget-text_selection';

        const tooltipSpan = document.createElement('span');
        tooltipSpan.className = 'doboard_task_widget-text_selection_tooltip';
        tooltipSpan.innerHTML = tooltipHtml;
        highlightWrapper.appendChild(tooltipSpan);

        const range = document.createRange();

        if (element.nodeType === Node.TEXT_NODE) {
            try {
                range.setStart(element, startPos);
                range.setEnd(element, endPos);
                const contents = range.extractContents();
                highlightWrapper.appendChild(contents);
                range.insertNode(highlightWrapper);
                setupLinkListener(tooltipSpan);
            } catch (e) { spotFixDebugLog(e); }
        } else {
            const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
            let node;
            let currentPos = 0;
            let startNode = null, startOffset = 0;
            let endNode = null, endOffset = 0;

            while ((node = walker.nextNode())) {
                let nodeLength = node.nodeValue.length;
                if (!startNode && currentPos + nodeLength >= startPos) {
                    startNode = node;
                    startOffset = startPos - currentPos;
                }
                if (!endNode && currentPos + nodeLength >= endPos) {
                    endNode = node;
                    endOffset = endPos - currentPos;
                    break;
                }
                currentPos += nodeLength;
            }

            if (startNode && endNode) {
                try {
                    range.setStart(startNode, startOffset);
                    range.setEnd(endNode, endOffset);
                    const contents = range.extractContents();
                    highlightWrapper.appendChild(contents);
                    range.insertNode(highlightWrapper);
                    setupLinkListener(tooltipSpan);
                } catch (error) {
                    spotFixDebugLog('Error updating element content: ' + error);
                }
            }
        }
    });

    function setupLinkListener(tooltip) {
        const link = tooltip.querySelector('.doboard_task_widget-see-task');
        if (link) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const idClass = link.className.split(' ').find(cls => cls.includes('__task-id-'));
                if (idClass) {
                    const taskId = idClass.split('__task-id-')[1];
                    widgetInstance.currentActiveTaskId = taskId;
                    widgetInstance.showOneTask();
                }
            });
        }
    }
}

/**
 * Scroll to an element by tag, class, and text content
 * @param {array} path - The path to the element
 * @return {boolean} - True if the element was found and scrolled to, false otherwise
 */
function spotFixScrollToNodePath(path) {
    const node = spotFixRetrieveNodeFromPath(path);
    if (node && node.scrollIntoView) {
        node.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return true;
    }
    return false;
}

function spotFixRemoveHighlights() {
    const textSelectionclassName = 'doboard_task_widget-text_selection';
    const spans = document.querySelectorAll('.' + textSelectionclassName);
    const affectedParents = new Set(); // Track unique parents

    spans.forEach(span => {
        const parent = span.parentNode;
        affectedParents.add(parent); // Mark parent as affected
        const tooltip = span.querySelector('.doboard_task_widget-text_selection_tooltip');
        if (tooltip) tooltip.remove();

        // Move all child nodes out of the span and into the parent
        while (span.firstChild) {
            parent.insertBefore(span.firstChild, span);
        }
        parent.removeChild(span);
    });

    // Normalize all affected parents to merge adjacent text nodes
    affectedParents.forEach(parent => parent.normalize());

    const elementSelectionClassName = 'doboard_task_widget-element_selection';
    const elements = document.querySelectorAll(`.${elementSelectionClassName}`);
    elements.forEach(element => {
        element.classList.remove(elementSelectionClassName);
    });
    const imageSelectionClassName = 'doboard_task_widget-image_selection';
    const images = document.querySelectorAll(`.${imageSelectionClassName}`);
    images.forEach(element => {
        element.classList.remove(imageSelectionClassName);
    });
}

/**
 * Validate nodePath as array of indices
 * @param {Array} nodePath
 * @returns {boolean}
 */
function spotFixIsValidNodePath(nodePath) {
    if (!Array.isArray(nodePath)) return false;
    if (nodePath.length === 0) return false;

    return nodePath.every(index => {
        return Number.isInteger(index) && index >= 0 && index < 1000;
    });
}

/**
 * Try to find selected image in selection.
 * @param selection
 * @returns {Node|*|null}
 */
function spotFixGetSelectedImage(selection) {

    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
        return null;
    }

    const range = selection.getRangeAt(0);

    // Is current end container IMG
    if (range.startContainer === range.endContainer &&
        range.startContainer.nodeType === Node.ELEMENT_NODE &&
        range.startContainer.tagName === 'IMG') {
        return range.startContainer;
    }

    // Get img in the range
    const walker = document.createTreeWalker(
        range.commonAncestorContainer,
        NodeFilter.SHOW_ELEMENT,
        {
            acceptNode: function(node) {
                return node.tagName === 'IMG' &&
                spotFixIsElementInRange(node, range) ?
                    NodeFilter.FILTER_ACCEPT :
                    NodeFilter.FILTER_REJECT;
            }
        }
    );

    let imgNode = walker.nextNode();
    if (imgNode) {
        return imgNode;
    }

    // start/end containers
    const startElement = spotFixGetElementFromNode(range.startContainer);
    const endElement = spotFixGetElementFromNode(range.endContainer);

    // If selection starts on image
    if (startElement && startElement.tagName === 'IMG' &&
        spotFixIsElementPartiallySelected(startElement, range)) {
        return startElement;
    }

    if (endElement && endElement.tagName === 'IMG' &&
        spotFixIsElementPartiallySelected(endElement, range)) {
        return endElement;
    }

    // 4. Get closest IMG
    const nearbyElements = spotFixFindNearbyElements(range);
    for (const element of nearbyElements) {
        if (element.tagName === 'IMG') {
            return element;
        }
    }

    return null;
}

function spotFixIsElementInRange(element, range) {
    const elementRange = document.createRange();
    elementRange.selectNode(element);
    return range.compareBoundaryPoints(Range.START_TO_START, elementRange) <= 0 &&
        range.compareBoundaryPoints(Range.END_TO_END, elementRange) >= 0;
}

function spotFixIsElementPartiallySelected(element, range) {
    const elementRect = element.getBoundingClientRect();
    const rangeRect = range.getBoundingClientRect();

    //  bounding rectangles is crossed
    return !(elementRect.right < rangeRect.left ||
        elementRect.left > rangeRect.right ||
        elementRect.bottom < rangeRect.top ||
        elementRect.top > rangeRect.bottom);
}

function spotFixGetElementFromNode(node) {
    return node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
}

/**
 * Find nearby elements in the range.
 * @param range
 * @returns {*[]}
 */
function spotFixFindNearbyElements(range) {
    const elements = [];
    const container = range.commonAncestorContainer;

    // search elements
    const previousElement = container.previousElementSibling;
    const nextElement = container.nextElementSibling;

    if (previousElement) {
        elements.push(previousElement);
    }
    if (nextElement) {
        elements.push(nextElement);
    }

    // Also check child container
    if (container.nodeType === Node.ELEMENT_NODE) {
        const children = container.children;
        for (let i = 0; i < children.length; i++) {
            if (spotFixIsElementPartiallySelected(children[i], range)) {
                elements.push(children[i]);
            }
        }
    }

    return elements;
}

/**
 * Calculate the path of a DOM node
 *
 * @param {Node} node
 * @return {int[]}
 */
function spotFixCalculateNodePath(node) {
    let path = [];
    while (node) {
        let index = 0;
        let sibling = node.previousSibling;
        while (sibling) {
            if (sibling.nodeType === 1) {
                index++;
            }
            sibling = sibling.previousSibling;
        }
        path.unshift(index);
        node = node.parentNode;
    }

    // Hard fix - need to remove first element to work correctly
    path.shift();

    return path;
}

/**
 * Retrieve a DOM node from a path
 *
 * @param {int[]} path
 * @return {*|null}
 */
function spotFixRetrieveNodeFromPath(path) {
    // @ToDo check if the path is correct
    if ( ! path ) {
        return null;
    }

    let node = document;
    for (let i = 0; i < path.length; i++) {
        node = node.children[path[i]];
        if ( ! node ) {
            return null;
        }
    }
    return node;
}

/**
 * Return bool if widget is closed in local storage
 * @returns {boolean}
 */
function storageGetWidgetIsClosed() {
    return spotfixStorage.getItem('spotfix_widget_is_closed') === '1';
}

/**
 * Return bool if widget closed state is defined in local storage
 * @returns {boolean}
 */
function storageWidgetCloseIsSet() {
    return spotfixStorage.getItem('spotfix_widget_is_closed') !== null;
}

/**
 * Save widget closed state
 * @param visible
 */
function storageSetWidgetIsClosed(visible) {
    spotfixStorage.setItem('spotfix_widget_is_closed', visible ? '1' : '0');
    if(visible) {
        wsSpotfix.close();
    } else {
        wsSpotfix.connect();
        wsSpotfix.subscribe();
    }
}

function storageResetLegacyWidgetHiddenState() {
    if (spotfixStorage.getItem('spotfix_widget_hidden_state_reset')) {
        return;
    }
    spotfixStorage.setItem('spotfix_widget_hidden_state_reset', '1');
    if (storageGetWidgetIsClosed()) {
        spotfixStorage.setItem('spotfix_widget_is_closed', '0');
    }
}

/**
 * Return bool if user is defined in local storage
 * @returns {boolean}
 */
function storageGetUserIsDefined() {
    return spotfixStorage.getItem('spotfix_user_id') !== null;
}

/**
 * Save data for updates check
 * @param tasks
 */
function storageSaveTasksUpdateData(tasks) {
    if (!tasks || !Array.isArray(tasks)) {
        return;
    }

    let storedTasks = {};
    try {
        storedTasks = JSON.parse(spotfixStorage.getItem('spotfix_task_updates') || '{}');
    } catch (error) {
        storedTasks = {};
    }

    tasks.forEach(task => {
        if (task.taskId && task.taskLastUpdate) {
            storedTasks[task.taskId] = {
                taskId: task.taskId,
                taskLastUpdate: task.taskLastUpdate
            };
        }
    });

    spotfixStorage.setItem('spotfix_task_updates', JSON.stringify(storedTasks));
}

function storageSaveTasksCount(tasks) {
    if (!tasks || !Array.isArray(tasks)) {
        return;
    }

    const count = tasks.filter(task => {
        return task.taskMeta;
    })?.length;

    spotfixStorage.setItem('spotfix_tasks_count', `${count}`);
}

/**
 * Check if a specific task has been updated since last check
 * @param taskId
 * @param currentLastUpdate
 * @returns {boolean|null}
 */
function storageCheckTaskUpdate(taskId, currentLastUpdate) {
    if (!taskId || !currentLastUpdate) {
        return null;
    }

    let storedTasks = {};
    try {
        storedTasks = JSON.parse(spotfixStorage.getItem('spotfix_task_updates') || '{}');
    } catch (error) {
        storedTasks = {};
    }
    const storedTask = storedTasks[taskId];

    if (!storedTask) {
        return false;
    }

    const storedUpdate = new Date(storedTask.taskLastUpdate);
    const currentUpdate = new Date(currentLastUpdate);
    return currentUpdate > storedUpdate;
}

/**
 * Add unread update for a specific task
 * @param taskId
 */
function storageAddUnreadUpdateForTaskID(taskId) {
    if (!taskId) {
        return;
    }

    let storedUnread = [];
    try {
        storedUnread = JSON.parse(spotfixStorage.getItem('spotfix_unread_updates') || '[]');
    } catch (error) {
        storedUnread = [];
    }

    if (!storedUnread.includes(taskId)) {
        storedUnread.push(taskId);
    }

    spotfixStorage.setItem('spotfix_unread_updates', JSON.stringify(storedUnread));
}

/**
 * Remove unread update for a specific task
 * @param taskId
 */
function storageRemoveUnreadUpdateForTaskID(taskId) {
    if (!taskId) {
        return;
    }

    let storedUnread = [];
    try {
        storedUnread = JSON.parse(spotfixStorage.getItem('spotfix_unread_updates') || '[]');
    } catch (error) {
        storedUnread = [];
    }
    storedUnread = storedUnread.filter(id => id !== taskId);
    spotfixStorage.setItem('spotfix_unread_updates', JSON.stringify(storedUnread));
}

/**
 * Check if there are any unread updates
 * @returns {boolean}
 */
function storageTasksHasUnreadUpdates() {
    let storedUnread = [];
    try {
        storedUnread = JSON.parse(spotfixStorage.getItem('spotfix_unread_updates') || '[]');
    } catch (error) {
        storedUnread = [];
    }

    return storedUnread.length > 0;
}

/**
 *  Check if a specific task has unread updates
 * @param taskId
 * @returns {boolean}
 */
function storageProvidedTaskHasUnreadUpdates(taskId) {
    if (!taskId) {
        return false;
    }

    let storedUnread = [];
    try {
        storedUnread = JSON.parse(spotfixStorage.getItem('spotfix_unread_updates') || '[]');
    } catch (error) {
        storedUnread = [];
    }

    return storedUnread.includes(taskId.toString());
}

function storageSaveSpotfixVersion (version) {
    if(version) {
        spotfixStorage.setItem('spotfix_app_version', `${version}`);
    } else {
        spotfixStorage.setItem('spotfix_app_version', '');
    }
}

function clearLocalstorageOnLogout () {
    spotfixStorage.removeItem('spotfix_email');
    spotfixStorage.removeItem('spotfix_session_id');
    spotfixStorage.removeItem('spotfix_user_id');
    spotfixStorage.removeItem('spotfix_accounts');
    wsSpotfix.close();
}


/**
 * Email validator for spotfix_email in localStorage
 * @param {string} email 
 * @returns {boolean} 
 */
function isValidSpotfixEmail(email) {
    if (!email || typeof email !== 'string') return false;
    if (email === 'undefined') return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * 
 * @returns {string|null}
 */
function getSpotfixEmail() {
    const email = spotfixStorage.getItem('spotfix_email');
    return isValidSpotfixEmail(email) ? email : null;
}

/**
 * 
 * @param {string} email 
 */
function setSpotfixEmail(email) {
    if (isValidSpotfixEmail(email)) {
        spotfixStorage.setItem('spotfix_email', email);
    } else {
        spotfixStorage.removeItem('spotfix_email');
    }
}
/**
 * Image editor for screenshots and attached images: arrows, rectangles, text and blur (pixelation).
 * Plain canvas, no dependencies. The result is a flat PNG: blurred areas are pixelated in the image itself,
 * so the hidden data can not be restored.
 *
 * Usage:
 *   SpotFixImageEditor.open(file, (editedBlob) => { ... });
 */

const SPOTFIX_EDITOR_CLASS = 'spotfix-image-editor';
const SPOTFIX_EDITOR_COLORS = ['#ff3b30', '#ffcc00', '#34c759', '#007aff', '#000000', '#ffffff'];
const SPOTFIX_EDITOR_MIN_SHAPE = 4; // px in image coordinates: ignore accidental clicks

const SPOTFIX_EDITOR_ICONS = {
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"' +
        ' stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="19" x2="19" y2="5"/>' +
        '<polyline points="9 5 19 5 19 15"/></svg>',
    rect: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">' +
        '<rect x="4" y="6" width="16" height="12" rx="1"/></svg>',
    text: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"' +
        ' stroke-linecap="round"><polyline points="5 7 5 5 19 5 19 7"/><line x1="12" y1="5" x2="12" y2="19"/>' +
        '<line x1="9" y1="19" x2="15" y2="19"/></svg>',
    blur: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">' +
        '<rect x="4" y="4" width="5" height="5"/><rect x="14" y="4" width="5" height="5" opacity=".4"/>' +
        '<rect x="9" y="9" width="5" height="5" opacity=".7"/><rect x="4" y="14" width="5" height="5" opacity=".4"/>' +
        '<rect x="14" y="14" width="5" height="5"/></svg>',
    undo: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"' +
        ' stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/>' +
        '<path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
};

/**
 * Full screen image editor (see the file comment above).
 */
class SpotFixImageEditor {
    /**
     * Opens the editor for an image file.
     *
     * @param {File|Blob} file - image to edit
     * @param {function(Blob)} onSave - called with the edited PNG when the user presses "Done"
     * @return {SpotFixImageEditor|null}
     */
    static open(file, onSave) {
        if (!file || !String(file.type).startsWith('image/')) {
            return null;
        }
        if (SpotFixImageEditor.current) {
            SpotFixImageEditor.current.close();
        }
        SpotFixImageEditor.current = new SpotFixImageEditor(file, onSave);
        return SpotFixImageEditor.current;
    }

    /**
     * @param {File|Blob} file
     * @param {function(Blob)} onSave
     */
    constructor(file, onSave) {
        this.onSave = onSave;
        this.tool = 'arrow';
        this.color = SPOTFIX_EDITOR_COLORS[0];
        this.shapes = [];
        this.draft = null; // the shape being drawn right now
        this.textInput = null;
        this.image = null;

        this.build();
        this.loadImage(file);
    }

    /**
     * Creates the overlay: toolbar and canvas.
     */
    build() {
        const root = document.createElement('div');
        root.className = SPOTFIX_EDITOR_CLASS;
        root.tabIndex = -1;
        root.setAttribute('role', 'dialog');
        root.setAttribute('aria-label', 'Edit image');

        // Keep the page and the widget from reacting to clicks, double clicks, selection and keys inside the editor.
        ['mousedown', 'mouseup', 'click', 'dblclick', 'keydown', 'keyup', 'touchstart', 'touchend']
            .forEach((type) => root.addEventListener(type, (event) => event.stopPropagation()));
        root.addEventListener('keydown', (event) => this.handleKeydown(event));

        const toolbar = document.createElement('div');
        toolbar.className = `${SPOTFIX_EDITOR_CLASS}__toolbar`;

        const tools = document.createElement('div');
        tools.className = `${SPOTFIX_EDITOR_CLASS}__group`;
        this.toolButtons = {};
        [['arrow', 'Arrow'], ['rect', 'Rectangle'], ['text', 'Text'], ['blur', 'Blur']].forEach(([tool, title]) => {
            const button = this.createButton(SPOTFIX_EDITOR_ICONS[tool], title, () => this.setTool(tool));
            this.toolButtons[tool] = button;
            tools.appendChild(button);
        });

        const colors = document.createElement('div');
        colors.className = `${SPOTFIX_EDITOR_CLASS}__group`;
        this.colorButtons = [];
        SPOTFIX_EDITOR_COLORS.forEach((color) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `${SPOTFIX_EDITOR_CLASS}__color`;
            button.style.backgroundColor = color;
            button.title = color;
            button.setAttribute('aria-label', `Color ${color}`);
            button.addEventListener('click', () => this.setColor(color));
            this.colorButtons.push([color, button]);
            colors.appendChild(button);
        });

        const history = document.createElement('div');
        history.className = `${SPOTFIX_EDITOR_CLASS}__group`;
        this.undoButton = this.createButton(SPOTFIX_EDITOR_ICONS.undo, 'Undo (Ctrl+Z)', () => this.undo());
        history.appendChild(this.undoButton);

        const actions = document.createElement('div');
        actions.className = `${SPOTFIX_EDITOR_CLASS}__group ${SPOTFIX_EDITOR_CLASS}__actions`;
        const cancel = this.createButton(null, 'Cancel', () => this.close(), 'Cancel');
        cancel.classList.add(`${SPOTFIX_EDITOR_CLASS}__btn-secondary`);
        const done = this.createButton(null, 'Done', () => this.save(), 'Done');
        done.classList.add(`${SPOTFIX_EDITOR_CLASS}__btn-primary`);
        actions.appendChild(cancel);
        actions.appendChild(done);

        toolbar.appendChild(tools);
        toolbar.appendChild(colors);
        toolbar.appendChild(history);
        toolbar.appendChild(actions);

        const stage = document.createElement('div');
        stage.className = `${SPOTFIX_EDITOR_CLASS}__stage`;

        const canvas = document.createElement('canvas');
        canvas.className = `${SPOTFIX_EDITOR_CLASS}__canvas`;
        canvas.addEventListener('pointerdown', (event) => this.handlePointerDown(event));
        canvas.addEventListener('pointermove', (event) => this.handlePointerMove(event));
        canvas.addEventListener('pointerup', (event) => this.handlePointerUp(event));
        canvas.addEventListener('pointercancel', () => this.cancelDraft());
        stage.appendChild(canvas);

        root.appendChild(toolbar);
        root.appendChild(stage);

        this.root = root;
        this.stage = stage;
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');

        this.setTool(this.tool);
        this.setColor(this.color);
        this.updateUndo();

        document.body.appendChild(root);
        root.focus();
    }

    /**
     * @param {string|null} iconSvg - trusted static SVG markup
     * @param {string} title
     * @param {Function} onClick
     * @param {string} label - visible text (for buttons without icon)
     * @return {HTMLButtonElement}
     */
    createButton(iconSvg, title, onClick, label = '') {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `${SPOTFIX_EDITOR_CLASS}__btn`;
        button.title = title;
        button.setAttribute('aria-label', title);
        if (iconSvg) {
            button.innerHTML = iconSvg; // static markup from SPOTFIX_EDITOR_ICONS
        } else {
            button.textContent = label;
        }
        button.addEventListener('click', onClick);
        return button;
    }

    /**
     * @param {File|Blob} file
     */
    loadImage(file) {
        const url = URL.createObjectURL(file);
        const image = new Image();
        image.onload = () => {
            URL.revokeObjectURL(url);
            this.image = image;
            this.canvas.width = image.naturalWidth;
            this.canvas.height = image.naturalHeight;
            // Line width and font size depend on the image size, so marks look the same on any screenshot.
            this.lineWidth = Math.max(3, Math.round(Math.max(image.naturalWidth, image.naturalHeight) / 300));
            this.fontSize = Math.max(16, this.lineWidth * 7);
            this.render();
        };
        image.onerror = () => {
            URL.revokeObjectURL(url);
            console.error('SpotFix: Unable to open the image in the editor.');
            this.close();
        };
        image.src = url;
    }

    /**
     * @param {string} tool - arrow | rect | text | blur
     */
    setTool(tool) {
        this.commitText();
        this.tool = tool;
        Object.entries(this.toolButtons).forEach(([name, button]) => {
            button.classList.toggle(`${SPOTFIX_EDITOR_CLASS}__btn--active`, name === tool);
            button.setAttribute('aria-pressed', name === tool ? 'true' : 'false');
        });
        this.canvas.style.cursor = tool === 'text' ? 'text' : 'crosshair';
    }

    /**
     * @param {string} color - #rrggbb
     */
    setColor(color) {
        this.color = color;
        this.colorButtons.forEach(([value, button]) => {
            button.classList.toggle(`${SPOTFIX_EDITOR_CLASS}__color--active`, value === color);
        });
        if (this.textInput) {
            this.textInput.style.color = color;
        }
    }

    /**
     * Removes the last shape (or the text being typed).
     */
    undo() {
        if (this.textInput) {
            this.removeTextInput();
            return;
        }
        this.shapes.pop();
        this.updateUndo();
        this.render();
    }

    /**
     * Disables the undo button when there is nothing to undo.
     */
    updateUndo() {
        if (this.undoButton) {
            this.undoButton.disabled = this.shapes.length === 0;
        }
    }

    /**
     * Converts a pointer position to image coordinates (the canvas is scaled down to fit the screen).
     *
     * @param {PointerEvent} event
     * @return {{x: number, y: number}}
     */
    toImagePoint(event) {
        const rect = this.canvas.getBoundingClientRect();
        const x = (event.clientX - rect.left) * (this.canvas.width / rect.width);
        const y = (event.clientY - rect.top) * (this.canvas.height / rect.height);
        return {
            x: Math.min(Math.max(x, 0), this.canvas.width),
            y: Math.min(Math.max(y, 0), this.canvas.height),
        };
    }

    /**
     * @param {PointerEvent} event
     */
    handlePointerDown(event) {
        if (!this.image || event.button > 0) {
            return;
        }
        event.preventDefault();
        const point = this.toImagePoint(event);

        if (this.tool === 'text') {
            this.commitText();
            this.openTextInput(point, event);
            return;
        }

        this.draft = {type: this.tool, color: this.color, x1: point.x, y1: point.y, x2: point.x, y2: point.y};
        try {
            // Keep receiving moves when the pointer leaves the canvas. Not critical if the browser refuses.
            this.canvas.setPointerCapture(event.pointerId);
        } catch (error) {
            // ignore
        }
    }

    /**
     * @param {PointerEvent} event
     */
    handlePointerMove(event) {
        if (!this.draft) {
            return;
        }
        const point = this.toImagePoint(event);
        this.draft.x2 = point.x;
        this.draft.y2 = point.y;
        this.render();
    }

    /**
     * @param {PointerEvent} event
     */
    handlePointerUp(event) {
        if (!this.draft) {
            return;
        }
        const draft = this.draft;
        this.draft = null;
        if (Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) >= SPOTFIX_EDITOR_MIN_SHAPE) {
            this.shapes.push(draft);
            this.updateUndo();
        }
        this.render();
    }

    /**
     * Drops the shape being drawn.
     */
    cancelDraft() {
        this.draft = null;
        this.render();
    }

    /**
     * @param {{x: number, y: number}} point - image coordinates
     * @param {PointerEvent} event
     */
    openTextInput(point, event) {
        const stageRect = this.stage.getBoundingClientRect();
        const canvasRect = this.canvas.getBoundingClientRect();
        const scale = canvasRect.width / this.canvas.width;

        const input = document.createElement('input');
        input.type = 'text';
        input.className = `${SPOTFIX_EDITOR_CLASS}__text-input`;
        input.placeholder = 'Type text…';
        input.style.left = `${event.clientX - stageRect.left}px`;
        input.style.top = `${event.clientY - stageRect.top}px`;
        input.style.fontSize = `${Math.max(12, this.fontSize * scale)}px`;
        input.style.color = this.color;
        input.addEventListener('keydown', (keyEvent) => {
            keyEvent.stopPropagation();
            if (keyEvent.key === 'Enter') {
                keyEvent.preventDefault();
                this.commitText();
            } else if (keyEvent.key === 'Escape') {
                keyEvent.preventDefault();
                this.removeTextInput();
            }
        });
        input.addEventListener('blur', () => this.commitText());

        this.textInput = input;
        this.textPoint = point;
        this.stage.appendChild(input);
        // Focus after the current pointer event, otherwise the browser moves focus back to the canvas.
        setTimeout(() => input.focus(), 0);
    }

    /**
     * Turns the typed text into a shape.
     */
    commitText() {
        if (!this.textInput) {
            return;
        }
        const text = this.textInput.value.trim();
        const point = this.textPoint;
        const color = this.color;
        this.removeTextInput();
        if (text) {
            this.shapes.push({type: 'text', color, x1: point.x, y1: point.y, text});
            this.updateUndo();
            this.render();
        }
    }

    /**
     * Removes the text field without adding the text.
     */
    removeTextInput() {
        if (!this.textInput) {
            return;
        }
        const input = this.textInput;
        this.textInput = null;
        input.remove();
    }

    /**
     * Escape closes the editor, Ctrl+Z undoes.
     *
     * @param {KeyboardEvent} event
     */
    handleKeydown(event) {
        if (event.key === 'Escape') {
            event.preventDefault();
            this.close();
        } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
            event.preventDefault();
            this.undo();
        }
    }

    /**
     * Redraws the image with all shapes.
     */
    render() {
        if (!this.image) {
            return;
        }
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.drawImage(this.image, 0, 0);

        const shapes = this.draft ? this.shapes.concat([this.draft]) : this.shapes;
        shapes.forEach((shape) => this.drawShape(shape, shape === this.draft));
    }

    /**
     * @param {Object} shape
     * @param {boolean} isDraft - the shape is still being drawn
     */
    drawShape(shape, isDraft) {
        switch (shape.type) {
        case 'arrow':
            this.drawArrow(shape);
            break;
        case 'rect':
            this.drawRect(shape);
            break;
        case 'text':
            this.drawText(shape);
            break;
        case 'blur':
            this.drawBlur(shape, isDraft);
            break;
        }
    }

    /**
     * @param {Object} shape
     */
    drawArrow({x1, y1, x2, y2, color}) {
        const ctx = this.ctx;
        const width = this.lineWidth;
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const length = Math.hypot(x2 - x1, y2 - y1);
        const head = Math.min(width * 5, length * 0.6);

        ctx.save();
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Shaft stops at the base of the head, so the tip stays sharp.
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2 - Math.cos(angle) * head * 0.8, y2 - Math.sin(angle) * head * 0.8);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 7), y2 - head * Math.sin(angle - Math.PI / 7));
        ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 7), y2 - head * Math.sin(angle + Math.PI / 7));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    /**
     * @param {Object} shape
     */
    drawRect({x1, y1, x2, y2, color}) {
        const ctx = this.ctx;
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = this.lineWidth;
        ctx.lineJoin = 'round';
        ctx.strokeRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
        ctx.restore();
    }

    /**
     * @param {Object} shape
     */
    drawText({x1, y1, text, color}) {
        const ctx = this.ctx;
        ctx.save();
        ctx.font = `bold ${this.fontSize}px 'SpotFix Inter', Inter, Arial, sans-serif`;
        ctx.textBaseline = 'top';
        // Contrast outline keeps the text readable on any background.
        ctx.lineWidth = Math.max(2, Math.round(this.fontSize / 6));
        ctx.lineJoin = 'round';
        ctx.strokeStyle = this.isLight(color) ? 'rgba(0, 0, 0, 0.85)' : 'rgba(255, 255, 255, 0.9)';
        ctx.strokeText(text, x1, y1);
        ctx.fillStyle = color;
        ctx.fillText(text, x1, y1);
        ctx.restore();
    }

    /**
     * Pixelates the area: scales it down and back up without smoothing. The original pixels are lost.
     *
     * @param {Object} shape
     * @param {boolean} isDraft - also draw a frame, so the user sees the area while dragging
     */
    drawBlur({x1, y1, x2, y2}, isDraft) {
        const x = Math.floor(Math.min(x1, x2));
        const y = Math.floor(Math.min(y1, y2));
        const w = Math.ceil(Math.abs(x2 - x1));
        const h = Math.ceil(Math.abs(y2 - y1));
        if (w < 1 || h < 1) {
            return;
        }

        const block = Math.max(8, Math.round(Math.max(this.canvas.width, this.canvas.height) / 100));
        const smallW = Math.max(1, Math.ceil(w / block));
        const smallH = Math.max(1, Math.ceil(h / block));

        const small = document.createElement('canvas');
        small.width = smallW;
        small.height = smallH;
        const smallCtx = small.getContext('2d');
        smallCtx.imageSmoothingEnabled = true;
        smallCtx.drawImage(this.canvas, x, y, w, h, 0, 0, smallW, smallH);

        const ctx = this.ctx;
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(small, 0, 0, smallW, smallH, x, y, w, h);
        if (isDraft) {
            ctx.setLineDash([this.lineWidth * 2, this.lineWidth * 2]);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.lineWidth = Math.max(1, Math.round(this.lineWidth / 2));
            ctx.strokeRect(x, y, w, h);
        }
        ctx.restore();
    }

    /**
     * @param {string} hex - #rrggbb
     * @return {boolean}
     */
    isLight(hex) {
        const value = parseInt(hex.slice(1), 16);
        const r = (value >> 16) & 255;
        const g = (value >> 8) & 255;
        const b = value & 255;
        return (r * 299 + g * 587 + b * 114) / 1000 > 150;
    }

    /**
     * Exports the result as PNG and passes it to onSave.
     */
    save() {
        this.commitText();
        this.draft = null;
        this.render();
        if (!this.image) {
            this.close();
            return;
        }
        const onSave = this.onSave;
        this.canvas.toBlob((blob) => {
            this.close();
            if (blob && typeof onSave === 'function') {
                onSave(blob);
            }
        }, 'image/png');
    }

    /**
     * Closes the editor without saving.
     */
    close() {
        this.removeTextInput();
        if (this.root) {
            this.root.remove();
            this.root = null;
        }
        if (SpotFixImageEditor.current === this) {
            SpotFixImageEditor.current = null;
        }
    }
}

SpotFixImageEditor.current = null;

const SPOTFIX_NATIVE_SCREENSHOT_SETTLE_DELAY = 300;
const SPOTFIX_SCREENSHOT_ERROR = 'Unable to take a screenshot due to the site\'s security settings (CORS).';

/**
 * File uploader handler for managing file attachments with validation and upload capabilities
 */
class FileUploader {
    /**
     * Create a new FileUploader instance
     * @param {function} escapeHtmlHandler - Function to escape HTML strings for security
     */
    constructor(escapeHtmlHandler) {
        /** @type {Array<{id: string, file: File}>} */
        this.files = [];

        /** @type {number} Maximum allowed file size in bytes */
        this.maxFileSize = 5 * 1024 * 1024; // 5MB

        /** @type {number} Maximum total size for all files in bytes */
        this.maxTotalSize = 25 * 1024 * 1024; // 25MB

        /** @type {number} Maximum number of files allowed */
        this.maxFiles = 5;

        /** @type {string[]} Allowed MIME types for files */
        this.allowedTypes = ['video/mp4', 'video/webm', 'image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];

        /** @type {function} HTML escaping function for XSS protection */
        this.escapeHtmlHandler = escapeHtmlHandler;

        /** @type {string[]} File size units for display */
        this.SIZE_UNITS = ['Bytes', 'KB', 'MB', 'GB'];
    }

    /**
     * Initialize elements and bindings. Should be called only for comments.
     * @returns {void}
     */
    init() {
        this.initializeElements();

        if (!this.uploaderWrapper) {
            return;
        }

        this.bindFilesInputChange();
    }

    /**
     * Define widget elements to work with uploader.
     * @returns {void}
     */
    initializeElements() {
        /** @type {HTMLInputElement|null} */
        this.fileInput = document.getElementById('doboard_task_widget__file-upload__file-input-button');

        /** @type {HTMLElement|null} */
        this.fileList = document.getElementById('doboard_task_widget__file-upload__file-list');

        this.uploaderWrapper = document.getElementById('doboard_task_widget__file-upload__wrapper');

        /** @type {HTMLElement|null} */
        this.errorMessage = document.getElementById('doboard_task_widget__file-upload__error');

        if (!this.fileInput || !this.fileList || !this.errorMessage || !this.uploaderWrapper) {
            console.warn('File uploader elements not found');
        }
    }

    /**
     * Define hidden file input change to run uploader logic.
     * @returns {void}
     */
    bindFilesInputChange() {
        if (this.fileInput) {
            this.fileInput.addEventListener('change', (e) => this.handleFileInputChange(e));
        }
    }

    /**
     * Bind action to paperclip button.
     * @param {HTMLElement} element - The paperclip button element
     * @returns {void}
     */
    bindPaperClipAction(element) {
        element.addEventListener('click', (e) => {
            e.preventDefault();
            if (this.fileInput) {
                this.fileInput.click();
            }
        });
    }

    /**
     * Handle file input change event
     * @param {Event} event - File input change event
     * @returns {void}
     */
    handleFileInputChange(event) {
        this.clearError();

        const selectedFiles = Array.from(event.target.files);
        if (this.files.length + selectedFiles.length > this.maxFiles) {
            this.showError(`Maximum ${this.maxFiles} files can be attached.`);
            return;
        }
        const validFiles = selectedFiles.filter(file => this.validateFile(file));

        validFiles.forEach(file => this.addFile(file));

        // Reset input to allow selecting same files again
        event.target.value = '';

        // show wrapper
        if (this.uploaderWrapper && this.uploaderWrapper.style) {
            this.uploaderWrapper.style.display = 'block';
        }
    }

    /**
     * Validate a file against upload constraints
     * @param {File} file - File to validate
     * @returns {boolean} True if file is valid, false otherwise
     */
    validateFile(file) {
        // Check file size
        if (file.size > this.maxFileSize) {
            this.showError(`File "${file.name}" is too large. Maximum size: ${this.formatFileSize(this.maxFileSize)}`);
            return false;
        }

        // Check total size
        const totalSize = this.getTotalSize() + file.size;
        if (totalSize > this.maxTotalSize) {
            this.showError(`Total files size exceeded. Maximum: ${this.formatFileSize(this.maxTotalSize)}`);
            return false;
        }

        // Check file type
        if (this.allowedTypes.length > 0 && !this.allowedTypes.includes(file.type)) {
            this.showError(`File type "${file.type}" for "${file.name}" is not supported.`);
            return false;
        }

        return true;
    }

    /**
     * Calculate total size of all files
     * @returns {number} Total size in bytes
     */
    getTotalSize() {
        return this.files.reduce((sum, fileData) => sum + fileData.file.size, 0);
    }

    /**
     * Add a file to the upload queue
     * @param {File} file - File to add
     * @returns {void}
     */
    addFile(file) {
        const fileWithId = {
            id: this.generateFileId(),
            file: file
        };

        this.files.push(fileWithId);
        this.renderFileList();
    }

    /**
     * Generate a unique file ID
     * @returns {string} Unique file identifier
     * @private
     */
    generateFileId() {
        return Date.now() + Math.random().toString(36).substr(2, 9);
    }

    /**
     * Remove a file from the upload queue
     * @param {string} fileId - ID of the file to remove
     * @returns {void}
     */
    removeFile(fileId) {
        this.files = this.files.filter(f => f.id !== fileId);
        this.renderFileList();
        this.clearError();
    }

    /**
     * Render the file list in the UI
     * @returns {void}
     */
    renderFileList() {
        if (!this.fileList) return;

        if (this.files.length === 0) {
            this.fileList.innerHTML = ksesFilter('<div style="text-align: center; color: #444c529e;">No files attached</div>');
            return;
        }

        const fileItems = this.files.map(fileData => this.createFileItem(fileData));
        this.fileList.innerHTML = ksesFilter('');
        fileItems.forEach(item => this.fileList.appendChild(item));
    }

    /**
     * Create file item element for display
     * @param {object} fileData - File data object
     * @param {string} fileData.id - File identifier
     * @param {File} fileData.file - File object
     * @returns {HTMLDivElement} File item DOM element
     */
    createFileItem(fileData) {
        const { file, id } = fileData;
        const fileItem = document.createElement('div');
        fileItem.className = 'doboard_task_widget__file-upload__file-item';

        fileItem.innerHTML = ksesFilter(`
            <div class="doboard_task_widget__file-upload__file-item-content">
                <div class="doboard_task_widget__file-upload__file_info">
                    <div class="doboard_task_widget__file-upload__file-name">${this.escapeHtmlHandler(String(file.name))}</div>
                    <div class="doboard_task_widget__file-upload__file_size">${this.formatFileSize(file.size)}</div>
                </div>
            </div>
            <button type="button" class="doboard_task_widget__file-upload__remove-btn" data-file-id="${id}" aria-label="Remove file">×</button>
        `);

        const removeBtn = fileItem.querySelector('.doboard_task_widget__file-upload__remove-btn');
        removeBtn.addEventListener('click', () => this.removeFile(id));

        if (this.isEditableImage(file)) {
            this.addImageEditControls(fileItem, fileData);
        }

        return fileItem;
    }

    /**
     * @param {File} file
     * @return {boolean}
     */
    isEditableImage(file) {
        return typeof SpotFixImageEditor !== 'undefined' &&
            ['image/png', 'image/jpeg', 'image/gif'].includes(file?.type);
    }

    /**
     * Adds a thumbnail and an "Edit" button to an image in the file list.
     *
     * @param {HTMLElement} fileItem
     * @param {{id: string, file: File}} fileData
     */
    addImageEditControls(fileItem, fileData) {
        const {file, id} = fileData;
        const openEditor = () => SpotFixImageEditor.open(file, (blob) => this.replaceFileWithImage(id, blob));

        const thumbUrl = URL.createObjectURL(file);
        const thumb = document.createElement('img');
        thumb.className = 'doboard_task_widget__file-upload__thumb';
        thumb.alt = '';
        thumb.title = 'Edit image';
        thumb.addEventListener('load', () => URL.revokeObjectURL(thumbUrl));
        thumb.addEventListener('error', () => URL.revokeObjectURL(thumbUrl));
        thumb.addEventListener('click', openEditor);
        thumb.src = thumbUrl;

        const info = fileItem.querySelector('.doboard_task_widget__file-upload__file_info');
        if (info) {
            info.insertBefore(thumb, info.firstChild);
        }

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'doboard_task_widget__file-upload__edit-btn';
        editBtn.title = 'Edit image';
        editBtn.setAttribute('aria-label', 'Edit image');
        editBtn.textContent = '✎';
        editBtn.addEventListener('click', openEditor);

        const removeBtn = fileItem.querySelector('.doboard_task_widget__file-upload__remove-btn');
        fileItem.insertBefore(editBtn, removeBtn);
    }

    /**
     * Replaces a file in the list with the edited image (PNG).
     *
     * @param {string} fileId
     * @param {Blob} blob - edited PNG
     */
    replaceFileWithImage(fileId, blob) {
        const index = this.files.findIndex((f) => f.id === fileId);
        if (index === -1 || !blob) {
            return;
        }
        const oldFile = this.files[index].file;
        const name = String(oldFile.name).replace(/\.[^.]+$/, '') + '.png';
        const newFile = new File([blob], name, {type: 'image/png', lastModified: Date.now()});

        if (newFile.size > this.maxFileSize) {
            this.showError(`File "${newFile.name}" is too large. Maximum size: ${this.formatFileSize(this.maxFileSize)}`);
            return;
        }
        if (this.getTotalSize() - oldFile.size + newFile.size > this.maxTotalSize) {
            this.showError(`Total files size exceeded. Maximum: ${this.formatFileSize(this.maxTotalSize)}`);
            return;
        }

        this.files[index] = {id: fileId, file: newFile};
        this.clearError();
        this.renderFileList();
    }

    /**
     * Format file size for display
     * @param {number} bytes - File size in bytes
     * @returns {string} Formatted file size string
     */
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + this.SIZE_UNITS[i];
    }

    /**
     * Show uploader error message
     * @param {string} message - Error message to display
     * @returns {void}
     */
    showError(message) {
        if (this.errorMessage) {
            this.errorMessage.textContent = message;
            this.errorMessage.style.display = 'block';
        }
    }

    /**
     * Clear uploader error message
     * @returns {void}
     */
    clearError() {
        if (this.errorMessage) {
            this.errorMessage.textContent = '';
            this.errorMessage.style.display = 'none';
        }
    }

    /**
     * Check if there are files to send
     * @returns {boolean} True if files are present, false otherwise
     */
    hasFiles() {
        return this.files.length > 0;
    }

    /**
     * Clear all files from upload queue
     * @returns {void}
     */
    clearFiles() {
        this.files = [];
        this.renderFileList();
    }

    /**
     * Validate file data structure before upload
     * @param {object} fileData - File data object to validate
     * @param {string} fileData.sessionId - Session identifier
     * @param {object} fileData.params - Additional parameters
     * @param {string} fileData.params.accountId - Account identifier
     * @param {string} fileData.params.projectToken - Project token
     * @param {string} fileData.commentId - Comment identifier
     * @param {string} fileData.fileName - File name
     * @param {File} fileData.fileBinary - File binary data
     * @returns {object} Validated file data
     * @throws {Error} When file data validation fails
     */
    validateFileData(fileData) {
        const validations = [
            { field: 'sessionId', type: 'string', message: 'No valid session found.' },
            { field: 'params.accountId', type: 'string', message: 'No valid account ID found.' },
            { field: 'params.projectToken', type: 'string', message: 'No valid project token found.' },
            { field: 'commentId', type: 'string', message: 'No valid commentId found.' },
            { field: 'fileName', type: 'string', message: 'No valid filename found.' }
        ];

        for (const validation of validations) {
            const value = this.getNestedValue(fileData, validation.field);
            if (!value || typeof value !== validation.type) {
                throw new Error(validation.message);
            }
        }

        if (!fileData.fileBinary || !(fileData.fileBinary instanceof File)) {
            throw new Error('No valid file object found.');
        }

        return fileData;
    }

    /**
     * Helper to get nested object values
     * @param {object} obj - Object to traverse
     * @param {string} path - Dot notation path to value
     * @returns {*} Value at the specified path
     * @private
     */
    getNestedValue(obj, path) {
        return path.split('.').reduce((current, key) => current?.[key], obj);
    }

    /**
     * Send single file attachment
     * @param {object} fileData - File data for upload
     * @returns {Promise<object>} Upload response
     */
    async sendSingleAttachment(fileData) {
        const validatedFileData = await this.validateFileData(fileData);
        return await attachmentAddDoboard(validatedFileData);
    }

    /**
     * Send all attachments for a comment
     * @param {object} params - Upload parameters
     * @param {string} sessionId - Session identifier
     * @param {string} commentId - Comment identifier
     * @returns {Promise<object>} Upload results
     */
    async sendAttachmentsForComment(params, sessionId, commentId) {
        /** @type {object} */
        const results = {
            preparedFilesCount: this.files.length,
            sentFilesCount: 0,
            fileResults: [],
            success: true
        };

        for (let i = 0; i < this.files.length; i++) {
            const fileData = this.files[i];
            /** @type {object} */
            const result = {
                success: false,
                response: null,
                error: null
            };

            try {
                const attachmentData = {
                    params,
                    sessionId,
                    commentId,
                    fileName: fileData.file.name,
                    fileBinary: fileData.file,
                    attachmentOrder: i
                };

                const response = await this.sendSingleAttachment(attachmentData);
                result.response = response;
                result.success = response.status === 200;

                if (result.success) {
                    results.sentFilesCount++;
                }
            } catch (error) {
                result.error = error.message;
            }

            results.fileResults.push(result);
        }

        results.success = results.preparedFilesCount === results.sentFilesCount;
        this.clearFiles();

        return results;
    }

    /**
    * Make a screenshot and add it as a file
    * @returns {Promise<void>}
    */

    showErrorNotification(message) {
        const toast = document.createElement('div');
        toast.textContent = message;

        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#ff4d4f',
            color: '#ffffff',
            padding: '12px 24px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: '999999',
            fontFamily: 'sans-serif',
            fontSize: '14px',
            transition: 'opacity 0.3s ease, bottom 0.3s ease',
            opacity: '0',
        });

        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.bottom = '40px';
        });

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.bottom = '30px';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    /**
     * Whether the browser can take a real (pixel) screenshot via the Screen Capture API.
     * Not available on mobile browsers and on non-secure (http) pages.
     *
     * @return {boolean}
     */
    canCaptureNatively() {
        return !!(window.isSecureContext && navigator.mediaDevices &&
            typeof navigator.mediaDevices.getDisplayMedia === 'function');
    }

    /**
     * Takes a real screenshot of the current tab via getDisplayMedia.
     * The browser asks the user to confirm which tab/window to capture.
     * Must be called from a user gesture (click). Throws if the user cancels or capture is blocked.
     *
     * @return {Promise<Blob>} PNG image of the visible viewport without the widget
     */
    async captureNativeScreenshot() {
        // Hide the widget before the stream starts, so it never gets into the frame.
        const hidden = [];
        document.querySelectorAll('.doboard_task_widget').forEach((el) => {
            hidden.push([el, el.style.getPropertyValue('visibility'), el.style.getPropertyPriority('visibility')]);
            el.style.setProperty('visibility', 'hidden', 'important');
        });

        let stream = null;
        const video = document.createElement('video');
        try {
            stream = await navigator.mediaDevices.getDisplayMedia({
                video: {displaySurface: 'browser'},
                audio: false,
                preferCurrentTab: true, // Chrome/Edge: offer the current tab in the dialog
                selfBrowserSurface: 'include',
                surfaceSwitching: 'exclude',
                monitorTypeSurfaces: 'exclude',
            });

            video.muted = true;
            video.playsInline = true;
            video.srcObject = stream;
            await video.play();

            // Let the page settle: the browser shows a "sharing this tab" bar, which may resize the viewport.
            await new Promise((resolve) => setTimeout(resolve, SPOTFIX_NATIVE_SCREENSHOT_SETTLE_DELAY));

            if (!video.videoWidth || !video.videoHeight) {
                throw new Error('Empty video frame');
            }

            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);

            const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
            if (!blob || blob.size < 100) {
                throw new Error('Empty screenshot');
            }
            return blob;
        } finally {
            if (stream) {
                stream.getTracks().forEach((track) => track.stop());
            }
            video.srcObject = null;
            hidden.forEach(([el, value, priority]) => {
                if (value) {
                    el.style.setProperty('visibility', value, priority);
                } else {
                    el.style.removeProperty('visibility');
                }
            });
        }
    }

    /**
     * Takes a real screenshot via getDisplayMedia and attaches it.
     * Used as a fallback when the usual screenshot failed after the user pressed the screenshot button.
     * Failures are only logged: no notifications are shown.
     */
    async makeNativeScreenshot() {
        // The browser opens its dialog only shortly after a user click. If the usual screenshot took too long,
        // the click is "expired" and the dialog can not be opened.
        if (navigator.userActivation && !navigator.userActivation.isActive) {
            console.log('SpotFix: Native screenshot skipped: the user click has expired.');
            return;
        }
        try {
            const blob = await this.captureNativeScreenshot();
            this.addScreenshotFile(blob);
        } catch (error) {
            // Cancelled by the user, blocked by the site, etc.
            console.log('SpotFix: Native screenshot failed.', error?.name || error);
        }
    }

    /**
     * @param {Blob} blob - PNG image
     */
    addScreenshotFile(blob) {
        if (!blob) {
            return;
        }
        const now = new Date();
        const fileName = `Screenshot_${now.getHours()}-${now.getMinutes()}_${now.getDate()}_` +
            `${now.getMonth() + 1}_${now.getFullYear()}.png`;
        const file = new File([blob], fileName, {type: 'image/png', lastModified: Date.now()});

        if (typeof this.validateFile === 'function' && this.validateFile(file)) {
            if (this.uploaderWrapper?.style) this.uploaderWrapper.style.display = 'block';
            if (typeof this.clearError === 'function') this.clearError();
            if (typeof this.addFile === 'function') this.addFile(file);
        }
    }

    /**
     * @param {boolean} showError - show a notification if the screenshot fails
     * @param {boolean} tryNative - if the usual screenshot fails, take a real one via getDisplayMedia
     *                              (the browser asks the user for permission). Only for the screenshot button:
     *                              the automatic screenshot passes showError = false and uses the usual way only.
     */
    async makeScreenshot(showError = true, tryNative = showError) {
        if (!this.files || !Array.isArray(this.files) || this.files.length >= this.maxFiles) {
            console.log('SpotFix: File count limit reached.');
            return;
        }

        if (typeof this.getTotalSize === 'function' && this.getTotalSize() >= this.maxTotalSize) {
            console.log('SpotFix: Size limit reached.');
            return;
        }

        let blob = null;

        let bgColor = window.getComputedStyle(document.body).backgroundColor;
        if (bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') bgColor = '#ffffff';

        const domtoimageLib = typeof domtoimage !== 'undefined' ? domtoimage : window.domtoimage;

        if (domtoimageLib) {
            try {
                const renderPromise = spotfixTechRunIgnored(() => domtoimageLib.toBlob(document.documentElement, {
                    bgcolor: bgColor,
                    width: window.innerWidth,
                    height: window.innerHeight,
                    style: {
                        transform: `translate(${-window.scrollX}px, ${-window.scrollY}px)`,
                        backgroundColor: bgColor
                    },
                    filter: (node) => {
                        if (node.classList && node.classList.contains('doboard_task_widget')) return false;
                        if (node.tagName === 'NOSCRIPT' || node.tagName === 'IFRAME') return false;
                        return true;
                    }
                }));

                const timeoutPromise = new Promise((_, reject) => {
                    setTimeout(() => reject(new Error('Timeout: dom-to-image. CORS')), 8000);
                });

                blob = await Promise.race([renderPromise, timeoutPromise]);

                if (!blob || (blob && blob.size < 100)) {
                    throw new Error('Blob is null or too small, render likely failed due to CORS');
                }

            } catch (error) {
                if (tryNative && this.canCaptureNatively()) {
                    await this.makeNativeScreenshot();
                } else if (showError) {
                    this.showErrorNotification(SPOTFIX_SCREENSHOT_ERROR);
                }
                return;
            }
        }

        this.addScreenshotFile(blob);
    }
}

class SpotFixTemplatesLoader {
    static getTemplateCode(templateName) {
        const templateMethod = this[templateName];

        if (typeof templateMethod !== 'function') {
            throw new Error(`Template method '${templateName}' not found`);
        }

        let template = templateMethod.call(this).trim();

        return template;
    }

    static all_issues() {
        return `
<div class="doboard_task_widget-container">
    <div class="doboard_task_widget-header">
        <div style="display: flex;align-items: center;gap: 8px;">
            <img src="{{logoDoBoardGreen}}"  alt="">
            <span title="Number of spots on the page and total">All spots </span>
        </div>
        <div class="doboard_task_widget-header-icons">
            <span id="addNewTaskButton">
                <img src="{{iconPlus}}"  alt="" class="doboard_task_widget_cursor-pointer">
            </span>
            <span id="maximizeWidgetContainer">
                <img src="{{iconMaximize}}" alt="" class="doboard_task_widget_cursor-pointer">
            </span>
            <span id="openUserMenuButton">
                <img src="{{userAvatar}}"  alt="" class="doboard_task_widget_cursor-pointer">
            </span>
            <img src="{{buttonCloseScreen}}"  alt="" class="doboard_task_widget-close_btn doboard_task_widget_cursor-pointer">
        </div>
    </div>
    <div class="doboard_task_widget-content doboard_task_widget-all_issues" style="display: flex; flex-direction: column;">
        <div class="doboard_task_widget-spinner_wrapper_for_containers">
            <div class="doboard_task_widget-spinner_for_containers"></div>
        </div>
        <div class="doboard_task_widget-all_issues-container" style="margin-top: 0px; flex-grow: 1; display: flex; flex-direction: column; justify-content: space-between">
        <div class="doboard_task_widget-all_issues-container-active" style="flex-grow: 1"></div>
        <div class="doboard_task_widget_tasks_list" style="min-height: 32px; max-height: 32px">
            <span>doBoard / SpotFix</span>
        </div>
        </div>
    </div>
</div>`;
    }

    static concrete_issue() {
        return `
<div id="doboard_task_widget_concrete-container" class="{{contenerClasess}}">
    <div class="doboard_task_widget-header" style="height: 42px; padding-top: 10px; align-items: flex-start">
        <div class="doboard_task_widget_return_to_all doboard_task_widget_cursor-pointer">
            <img src="{{chevronBack}}" alt="" title="Return to all spots list">
            <span title="Return to all spots list"> All {{issuesCounter}}</span>
        </div>
        <div class="doboard_task_widget-issue-title">
            <span class="doboard_task_widget-issue-title-text" title="{{issueTitle}}">{{issueTitle}}</span>
            <span>{{amountOfComments}}</span>
        </div>
        <div class="doboard_task_widget-header-icons">
            <span id="maximizeWidgetContainer">
                <img src="{{iconMaximize}}"  alt="" class="doboard_task_widget_cursor-pointer">
            </span>
            <span id="openSpotMenuButton">
                <img src="{{userAvatar}}" style="height: 22px; width: 22px; border-radius: 50%"  alt="" class="doboard_task_widget_cursor-pointer">
            </span>
            <img src="{{buttonCloseScreen}}"  alt="" class="doboard_task_widget-close_btn doboard_task_widget_cursor-pointer">
        </div>
    </div>
    <div class="doboard_task_widget-content doboard_task_widget-concrete_issue">
        <div id="spotfix_doboard_task_widget_url" class="spotfix_doboard_task_widget_url">
               {{taskFormattedPageUrl}}
        </div>
        <div class="doboard_task_widget-spinner_wrapper_for_containers">
            <div class="doboard_task_widget-spinner_for_containers"></div>
        </div>
        <div class="doboard_task_widget-concrete_issues-container">
        </div>
        <div class="doboard_task_widget-message-wrapper hidden" style="margin-bottom: 1px">
            <span id="doboard_task_widget-error_message-header"></span>
            <div id="doboard_task_widget-error_message"></div>
        </div>
        <div id="spotfix_widget_task_send_message_container" class="doboard_task_widget-send_message doboard_task_widget-spotfix-editor">
             <textarea name="doboard_task_widget_message" id="doboard_task_widget-send_message_input_SpotFix" class="doboard_task_widget-send_message_input" placeholder="Write a message..."></textarea>
            </div>
            <div class="doboard_task_widget__file-upload__wrapper" id="doboard_task_widget__file-upload__wrapper">
                <div class="doboard_task_widget__file-upload__list-header">Attached files</div>
                <div class="doboard_task_widget__file-upload__file-list" id="doboard_task_widget__file-upload__file-list"></div>
                <div class="doboard_task_widget__file-upload__error" id="doboard_task_widget__file-upload__error"></div>
                <input type="file" class="doboard_task_widget__file-upload__file-input-button" id="doboard_task_widget__file-upload__file-input-button" multiple accept="*/*">
            </div>
        </div>
    </div>
</div>
`;
    }

    static concrete_issue_day_content() {
        return `
<div class="doboard_task_widget-concrete_issue-day_content">
    <div class="doboard_task_widget-concrete_issue_day_content-month_day">{{dayContentMonthDay}}</div>
    <div class="doboard_task_widget-concrete_issue_day_content-messages_wrapper">{{dayContentMessages}}</div>
    {{statusFixedHtml}}
</div>
`;
    }

    static concrete_issue_messages() {
        return `
<div class="doboard_task_widget-comment_data_wrapper doboard_task_widget-comment_data_{{issueMessageClassOwner}}">
    <div class="{{avatarCSSClass}}" style="{{avatarStyle}}">
        <span class="doboard_task_widget-avatar-initials {{initialsClass}}">{{taskAuthorInitials}}</span>
    </div>
    <div class="doboard_task_widget-comment_text_container">
        <div class="doboard_task_widget-comment_body">{{commentBody}}</div>
        <div class="doboard_task_widget-comment_attachments">{{commentAttachments}}</div>
        <div id="{{commentId}}" class="doboard_task_widget-comment_time">
            <a href="{{commentLink}}">{{commentTime}}</a>
        </div>
    </div>
</div>
`;
    }

    static concrete_issue_attachment() {
        return `
        <div class="doboard_task_widget-attachment_item {{attachmentClass}}" data-attachment-url="{{attachmentUrl}}" data-is-image="{{attachmentIsImage}}">
            <img src="{{attachmentIcon}}" alt="{{attachmentFilename}}">
            <span class="doboard_task_widget-attachment_filename">{{attachmentFilename}}</span>
        </div>
    `;
    }

    static create_issue() {
        return `
<div class="doboard_task_widget-container">
    <div class="doboard_task_widget-header">
        <div style="display: flex;align-items: center;gap: 8px;">
            <img src="{{logoDoBoardGreen}}"  alt="">
            <span>Report an issue</span>
        </div>
        <div class="doboard_task_widget-header-icons">
            <span id="maximizeWidgetContainer">
                <img src="{{iconMaximize}}"  alt="" class="doboard_task_widget_cursor-pointer">
            </span>
            <span id="openTasksList">
                <img src="{{iconListMinimalistic}}"  alt="" class="doboard_task_widget_cursor-pointer">
            </span>
            <span id="openUserMenuButton">
                 <img src="{{iconEllipsesMore}}"  alt="" class="doboard_task_widget_cursor-pointer">
            </span>
            <img src="{{buttonCloseScreen}}"  alt="" class="doboard_task_widget-close_btn doboard_task_widget_cursor-pointer">
        </div>
    </div>
    <div class="doboard_task_widget-content doboard_task_widget-create_issue" style="display: flex; flex-direction: column">

        <div class="doboard_task_widget-element-container">
            <span>
                Tell us about any issue you’re experiencing on <span style="text-decoration: underline">{{currentDomain}}</span>. 
                You’re also welcome to review spelling, grammar, or ask a question related to this page.
            </span>
        </div>

        <div class="doboard_task_widget-input-container">
            <input id="doboard_task_widget-title" placeholder=" " class="doboard_task_widget-field" name="title" value="{{selectedText}}" required>
            <label class="spotfix_placeholder_title" for="doboard_task_widget-title">Report name</label>
        </div>

        <div id="doboard_task_widget-description-container" class="doboard_task_widget-input-container doboard_task_widget-input-container-textarea" style="flex-grow: 1; min-height: 188px">
            <textarea id="doboard_task_widget-description" class="doboard_task_widget-field" name="description" placeholder="Describe the issue using at least 10 characters." required></textarea>
            <label for="doboard_task_widget-description" style="top:1px" class="doboard_task_widget-field-textarea-label" >Description</label>
        </div>

        <div class="doboard_task_widget-tech_data" id="doboard_task_widget-tech_data">
            <div class="doboard_task_widget-tech_data-main">
                <label class="doboard_task_widget-tech_data-option">
                    <input type="checkbox" id="doboard_task_widget-tech_data-enabled" class="doboard_task_widget-tech_data-main_checkbox">
                    <span>Add technical data</span>
                </label>
                <span class="doboard_task_widget-tech_data-chevron" id="doboard_task_widget-tech_data-chevron"></span>
            </div>
            <div class="doboard_task_widget-tech_data-options" id="doboard_task_widget-tech_data-options">
                <label class="doboard_task_widget-tech_data-option">
                    <input type="checkbox" id="doboard_task_widget-tech_data-device" class="doboard_task_widget-tech_data-sub">
                    <span>Device and environment</span>
                </label>
                <label class="doboard_task_widget-tech_data-option">
                    <input type="checkbox" id="doboard_task_widget-tech_data-js_errors" class="doboard_task_widget-tech_data-sub">
                    <span>JS errors</span>
                </label>
                <label class="doboard_task_widget-tech_data-option">
                    <input type="checkbox" id="doboard_task_widget-tech_data-network_errors" class="doboard_task_widget-tech_data-sub">
                    <span>Network errors</span>
                </label>
            </div>
        </div>

        <div class="doboard_task_widget__file-upload__wrapper" id="doboard_task_widget__file-upload__wrapper">
            <div class="doboard_task_widget__file-upload__list-header">Attached files</div>
            <div class="doboard_task_widget__file-upload__file-list" id="doboard_task_widget__file-upload__file-list"></div>
            <div class="doboard_task_widget__file-upload__error" id="doboard_task_widget__file-upload__error"></div>
            <input type="file" class="doboard_task_widget__file-upload__file-input-button" id="doboard_task_widget__file-upload__file-input-button" multiple accept="*/*">
        </div>
        <div class="doboard_task_widget-logged-user-name">
            <img src="{{userAvatarLoginBlock}}"  alt="">
            <span>Reporting as <b>{{userNameLoginBlock}}</b></span>
        </div>
        <div class="doboard_task_widget-login">
            <span  class="doboard_task_widget-login-icon" >
            <img style="margin-right: 8px" src="{{iconGuestAvatar}}"  alt="">
            <span style="flex-grow: 1">
             <span>Reporting as <b>Guest</b></span><br/>
                Sign up here to receive notifications.
                </span>
               
            </span>
            <div class="doboard_task_widget-accordion">
            
                   <div class="doboard_task_widget-input-container-phantom">
                        <div class="doboard_task_widget-input-container"></div>
                        <div class="doboard_task_widget-auth-inputs-container">
                            <div class="doboard_task_widget-input-container">
                                <input id="doboard_task_widget-user_name" class="doboard_task_widget-field" type="text" name="user_name">
                                <label for="doboard_task_widget-user_name">Nickname</label>
                            </div>
            
                            <div class="doboard_task_widget-input-container">
                                <input id="doboard_task_widget-user_email" class="doboard_task_widget-field" type="email" name="user_email">
                                <label for="doboard_task_widget-user_email">Email</label>
                            </div>
                            <div class="doboard_task_widget-input-container hidden">
                                <input id="doboard_task_widget-user_password" class="doboard_task_widget-field" type="password" name="user_password">
                                <label for="doboard_task_widget-user_password">Password</label>
                            </div>
                        </div>
                        <button id="doboard_task_widget-register_only_button" class="doboard_task_widget-submit_button doboard_task_widget-hidden" style="margin-top: 8px; width: 100%;">Sign up</button>
                        <br/>
                        <i>Note about DoBoard register and accepting email notifications about tasks have to be here.</i>
                        
                        <i>If you are a doBoard user, use same Email and password as at <a href="https://doboard.com" target="_blank" rel="nofollow">doboard.com</a>
                            on the <span id="doboard_task_widget-show_login_form" class="doboard_task_widget-show_login_form">login page</span>
                         </i>
                 </div> 
                     
                 <div id="doboard_task_widget-input-container-login" style="margin-top: 16px" class="doboard_task_widget-input-container-login doboard_task_widget-hidden">
                        <div class="doboard_task_widget-input-container">
                            <input id="doboard_task_widget-login_email" class="doboard_task_widget-field" type="email" name="login_email">
                            <label for="doboard_task_widget-login_email">Email</label>
                        </div>
                        <div class="doboard_task_widget-input-container">
                            <input id="doboard_task_widget-login_password" class="doboard_task_widget-field" type="password" name="login_password">
                            <label for="doboard_task_widget-login_password">Password</label>
                            <span class="doboard_task_widget-bottom-eye-icon" id="doboard_task_widget-password-toggle"></span>
                        </div>
                        <div>  
                                <span id="doboard_task_widget-forgot_password" class="doboard_task_widget-forgot_password">Forgot Password?</span>
                        </div> 
                        <div class="doboard_task_widget-login-buttons-wrapper">
                            <button id="doboard_task_widget-on_phantom_login_page" class="doboard_task_widget-submit_button">Cancel</button>
                            <button id="doboard_task_widget-login_button" class="doboard_task_widget-submit_button">Log in</button>
                        </div>
                        <div>
                            <i><span id="doboard_task_widget-login-is-invalid" class="doboard_task_widget-login-is-invalid doboard_task_widget-hidden">Login or password is invalid </span></i>
                        </div>
                 </div>
                 <div id="doboard_task_widget-container-login-forgot-password-form" class="doboard_task_widget-forgot_password_form doboard_task_widget-hidden">
                     <div class="doboard_task_widget-input-container">
                         <input id="doboard_task_widget-forgot_password_email" class="doboard_task_widget-field" type="email" name="forgot_password_email">
                         <label for="doboard_task_widget-forgot_password_email">Email</label>
                     </div>
                     <div class="doboard_task_widget-login-buttons-wrapper">
                         <button id="doboard_task_widget-forgot_password-black" class="doboard_task_widget-submit_button">Cancel</button>
                         <button id="doboard_task_widget-restore_password_button" class="doboard_task_widget-submit_button">Restore password</button>
                     </div>
                </div>
            </div>

        </div>

        <div class="doboard_task_widget-field">
            <div class="doboard_task_widget-visibility-toggle">
              <div style="display: flex; align-items: center">
                  <img src="{{iconPublic}}" alt="">
                  <span style="color: #252A2F; margin-left: 6px;">Public
                  <span style="color: #707A83; font-size: 12px; margin-left: 6px;">(your message will be public to all visitors)</span>
                  </span>
              </div>      
              <label class="toggle" style="margin-left: 8px; top: 4px">
                  <input id="spotfix-widget-create-task-visibility" type="checkbox">
                  <span class="slider"></span>
              </label>
            </div>
            <button id="doboard_task_widget-submit_button" style="min-width: 270px; margin-top: 0px" class="doboard_task_widget-submit_button">Send report</button>
        </div>

        <div class="doboard_task_widget-message-wrapper hidden">
            <span id="doboard_task_widget-error_message-header"></span>
            <div id="doboard_task_widget-error_message"></div>
        </div>
    </div>
</div>
`;
    }

    static list_issues() {
        return `
<div class="doboard_task_widget-task_row issue-item {{elementBgCSSClass}}" data-node-path='[{{nodePath}}]' data-task-id='{{taskId}}'>
    <div class="{{avatarCSSClass}}" style="{{avatarStyle}}">
        <span class="doboard_task_widget-avatar-initials {{initialsClass}}">{{taskAuthorInitials}}</span>
    </div>
    <div class="doboard_task_widget-description_container">
        <div class="doboard_task_widget-task_title" style="cursor: pointer">
            <div class="doboard_task_widget-task_title-details">
                    <span class="doboard_task_widget-task_title-text">{{taskTitle}}</span>
                    <img src="{{iconOfVisibility}}" alt="">
                <div class="doboard_task_widget-task_title_public_status_img">
                    <img src="{{taskPublicStatusImgSrc}}" alt="" title="{{taskPublicStatusHint}}">
                </div>
                <span class="doboard_task_widget-task_title-unread_block {{classUnread}}"></span>
            </div>
            <div class="doboard_task_widget-task_title-last_update_time">{{taskLastUpdate}}</div>
        </div>
        <div class="doboard_task_widget-bottom">
            <div class="doboard_task_widget-task_page_url">
                <img src="{{iconLinkChain}}" />
                   <a class="spotfix_widget_task_url" title="{{taskPageUrlTitle}}">{{taskPageUrl}}</a>
                   <a class="spotfix_widget_task_url-short" style="display: none" title="{{taskPageUrlTitle}}">{{taskFormattedPageUrl}}</a>
                   <a class="spotfix_widget_task_url-full" style="display: none" title="{{taskPageUrlTitle}}">{{taskPageUrlFull}}</a>
             </div>
                {{statusFixedHtml}}
                {{amountOfComments}}
                {{noRelevantHtml}}
        </div>
    </div>
</div>
`;
    }

    static user_menu() {
        return `
<div class="doboard_task_widget-container">
    <div class="doboard_task_widget-user_menu-header">
        <div class="doboard_task_widget-user_menu-header-top">
            <div id="spotfix_back_button" class="doboard_task_widget_cursor-pointer" 
            style="display: flex;align-items: center;gap: 8px;">
                <img src="{{chevronBackDark}}" alt="">
                <span> Back</span>
            </div>
            <div>
                <img src="{{buttonCloseScreen}}"  alt="" class="doboard_task_widget-close_btn doboard_task_widget_cursor-pointer">
            </div>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center">
             <img class="doboard_task_widget-user_menu-header-avatar" src="{{avatar}}" alt="">
             <span id="spotfix_user-menu_name" style="font-size: 16px; font-weight: 700">{{userName}}</span>
             <span id="spotfix_user-menu_email" style="font-size: 12px;">{{email}}</span>
             <span id="doboard_task_widget-user_menu-signlog_button" style="display: none">
                 <a style="cursor: pointer" rel="nofollow" target="_blank">Sign up or Log in</a>
             </span>
        </div>
    </div>
    <div class="doboard_task_widget-content" style="min-height:200px ">
        <div style="height: 392px">
        <div style="position: sticky; top: 0; margin-top: 8px">
            <div class="doboard_task_widget-user_menu-item">
                <img src="{{iconEye}}" alt="" style="margin-right: 12px">
                <div style="display: flex; justify-content: space-between; flex-grow: 1; align-items: center">
                    <span style="display: inline-flex; flex-direction: column">
                        <span style="font-weight: 500; font-size: 14px; color: #252A2F; margin-bottom: 4px">
                        Show widget on my screen</span>
                        <span style="font-size: 10px; color: #40484F">
                        The widget will be visible again if you select any text on the site</span>
                    </span>
                    <label class="toggle" style="margin-left: 8px">
                      <input id="widget_visibility" type="checkbox">
                      <span class="slider"></span>
                    </label>
                </div>
            </div>
            <div class="doboard_task_widget-user_menu-item" style="padding-right: 12px">
                <img src="{{iconTwoSidesArrows}}" alt="" style="margin-right: 12px">
                <div style="display: flex; justify-content: space-between; flex-grow: 1; align-items: center">
                    <span style="display: inline-flex; padding-top: 4px">
                        <span style="font-weight: 500; font-size: 14px; color: #252A2F; margin-bottom: 4px">
                        Show widget on screen side</span>
                    </span>
                    <div style="padding-right: 16px; display: flex">
                        <button id="spotfix_widget-task-menu_left" type="button">Left</button>
                        <button id="spotfix_widget-task-menu_right" style="margin-left: 16px" type="button">Right</button>
                    </div>
                </div>
            </div>
           <div class="doboard_task_widget-user_menu-item">
                <img src="{{iconListMinimalisticDark}}" alt="" style="margin-right: 12px">
                <div style="display: flex; justify-content: space-between; flex-grow: 1; align-items: center">
                    <span style="display: inline-flex; padding-top: 4px">
                        <span style="font-weight: 500; font-size: 14px; color: #252A2F; margin-bottom: 4px">
                        Open spots lists on double click</span>
                    </span>
                    <label class="toggle" style="margin-left: 8px">
                      <input id="spofix-screen-dblckick-list" type="checkbox">
                      <span class="slider"></span>
                    </label>
                </div>
            </div>
            <div class="doboard_task_widget-user_menu-item" style="display: none">
                <span id="doboard_task_widget-user_menu-logout_button">
                    <img src="{{iconDoor}}" alt="" style="margin-right: 12px; cursor: pointer">
                    <span class="logout_button">Log out</span>
                </span>
            </div>
            
            <div id="doboard_task_widget-input-container-login" style="display: none"
            class="doboard_task_widget-input-container-login doboard_task_widget-input-container-login-menu ">
                <div class="doboard_task_widget-input-container">
                    <input id="doboard_task_widget-login_email" class="doboard_task_widget-field" type="email" name="login_email">
                    <label for="doboard_task_widget-login_email">Email</label>
                </div>
                <div class="doboard_task_widget-input-container">
                    <input id="doboard_task_widget-login_password" class="doboard_task_widget-field" type="password" name="login_password">
                    <label for="doboard_task_widget-login_password">Password</label>
                    <span class="doboard_task_widget-bottom-eye-icon" id="doboard_task_widget-password-toggle"></span>
                </div>
                <div>
                        <span id="doboard_task_widget-forgot_password" class="doboard_task_widget-forgot_password">Forgot Password?</span>
                </div>
                <div class="doboard_task_widget-field">
                    <button id="doboard_task_widget-login_button" class="doboard_task_widget-submit_button">Log in</button>
                </div>
                <div>
                    <i><span id="doboard_task_widget-login-is-invalid" class="doboard_task_widget-login-is-invalid doboard_task_widget-hidden">Login or password is invalid </span></i>
                </div>
             </div>
             <div id="doboard_task_widget-container-login-forgot-password-form" class="doboard_task_widget-forgot_password_form doboard_task_widget-forgot_password_form-menu doboard_task_widget-hidden">
                 <div class="doboard_task_widget-input-container">
                     <input id="doboard_task_widget-forgot_password_email" class="doboard_task_widget-field" type="email" name="forgot_password_email">
                     <label for="doboard_task_widget-forgot_password_email">Email</label>
                 </div>
                 <div class="doboard_task_widget-login-buttons-wrapper">
                     <button id="doboard_task_widget-forgot_password-black" class="doboard_task_widget-submit_button">Cancel</button>
                     <button id="doboard_task_widget-restore_password_button" class="doboard_task_widget-submit_button">Restore password</button>
                 </div>
            </div>
            
        </div>
        </div>
        <div class="doboard_task_widget-menu-footer">
            <span>{{spotfixVersion}}</span>
            <span>Powered by
            <a rel="nofollow" target="_blank" href="https://doboard.com">
             doBoard
            </a></span>
        </div>
        <div class="doboard_task_widget-message-wrapper hidden">
            <span id="doboard_task_widget-error_message-header"></span>
        <div id="doboard_task_widget-error_message"></div>
    </div>
    </div>
</div>`;
    }

    static spot_menu() {
        return `
<div class="doboard_task_widget-container">
    <div class="doboard_task_widget-user_menu-header">
        <div class="doboard_task_widget-user_menu-header-top">
            <div id="spotfix_back_button" class="doboard_task_widget_cursor-pointer" 
            style="display: flex;align-items: center;gap: 8px;">
                <img src="{{chevronBackDark}}" alt="">
                <span> Back</span>
            </div>
            <div>
                <img src="{{buttonCloseScreen}}"  alt="" class="doboard_task_widget-close_btn doboard_task_widget_cursor-pointer">
            </div>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center">
             <span id="spotfix_widget-task-menu_name">{{taskName}}
             <img src="{{taskType}}" alt="" style="margin-left: 6px">
             </span>
             <span id="spotfix_widget-task-menu_users">{{viewersCount}}</span>
        </div>
    </div>
    <div class="doboard_task_widget-content" style="min-height:200px ">
        <div style="min-height: 392px">
        <div style="margin-top: 8px">
            <div class="doboard_task_widget-task_menu-item">
                <img src="{{iconHighlight}}" alt="" style="margin-right: 12px">
                <div style="display: flex; justify-content: space-between; flex-grow: 1; align-items: center">
                    <span style="font-weight: 400; font-size: 14px; color: #252A2F; display: inline-flex; flex-direction: column;">
                        Highlight issue
                        <span style="font-weight: 400; font-size: 12px; color: #707A83;">Available only to authorized users</span>
                        </span>
                    <label class="toggle" style="margin-left: 8px">
                      <input id="highlight_the_spot" type="checkbox">
                      <span class="slider"></span>
                    </label>
                </div>
            </div>
            <div class="doboard_task_widget-task_menu-item">
                <img src="{{iconMute}}" alt="" style="margin-right: 12px">
                <div style="display: flex; justify-content: space-between; flex-grow: 1; align-items: center">
                    <span style="font-weight: 400; font-size: 14px; color: #252A2F; display: inline-flex; flex-direction: column;">
                        Mute conversation
                        <span style="font-weight: 400; font-size: 12px; color: #707A83;">Available only to authorized users</span>
                        </span>
                    <label class="toggle" style="margin-left: 8px">
                      <input id="unsubscribe_from_spot" type="checkbox">
                      <span class="slider"></span>
                    </label>
                </div>
            </div>
            <div class="doboard_task_widget-task_menu-item doboard_task_widget-task_menu-item-link">
                <img src="{{iconLinkChainDark}}" alt="" style="margin-right: 12px">
                <div class="doboard_task_widget-task_menu-item-link-body">
                    <span>Link the doBoard task</span>
                    <a href="{{doboardLink}}" target="_blank" rel="noopener noreferrer">{{doboardLinkShort}}</a>
                </div>
            </div>
            <div class="doboard_task_widget-task_menu-item doboard_task_widget-task_menu-item-link">
                <img src="{{iconLinkChainDark}}" alt="" style="margin-right: 12px">
                <div class="doboard_task_widget-task_menu-item-link-body">
                    <span>Link to the spot</span>
                    <a href="{{spotLink}}" rel="nofollow">{{spotLink}}</a>
                </div>
            </div>
            <div class="doboard_task_widget-task_menu-item-viewers" >
                {{viewers}}
            </div>
        </div>
        </div>
        <div class="doboard_task_widget-menu-footer">
            <span>{{spotfixVersion}}</span>
            <span>Powered by
            <a rel="nofollow" target="_blank" href="https://doboard.com">
             doBoard
            </a></span>
        </div>
    </div>
</div>`;
    }

    static wrap() {
        return `
<div class="doboard_task_widget-wrap" style="bottom: {{position}}">
<img src="{{iconMarker}}" />
<!--    <img src="{{logoDoBoardWrap}}" alt="Doboard logo">-->
    <div id="doboard_task_widget-task_count" class="hidden"></div>
</div>`;
    }

    static wrap_review() {
        return `<button id="doboard_task_widget_button" class="doboard_task_widget-wrap wrap_review" style="bottom: {{position}}; background-color: rgba(255,255,255,.9) !important;">
                    <span>
                          <img src="{{iconMarker}}" />
                    <span id="review_content_button_text">Review content</span>
                    </span> 
                    <span id="doboard_task_widget_goToListButton">
                        <img src="{{iconList}}" />
                        <span>View spot list</span>
                    </span>
                </button>`;
    }

    static fixedHtml() {
        return `<p style="margin: 0"><span class="doboard_task_widget-bottom-is-fixed">Finished</span></p>`;
    }

    static noRelevantHtml() {
        return `<p style="margin: 0"><span class="doboard_task_widget-bottom-is-norelevant">No longer relevant</span></p>`;
    }
    static fixedTaskHtml() {
        return `<p class="doboard_task_widget-bottom-is-fixed-task-block"><span class="doboard_task_widget-bottom-is-fixed-task">This issue already fixed</span></p>`;
    }

    static imageLightbox() {
        return `
        <div class="doboard_task_widget-lightbox" id="doboard_task_widget-lightbox">
            <div class="doboard_task_widget-lightbox-overlay"></div>
            <div class="doboard_task_widget-lightbox-content">
                <img src="{{imageUrl}}" alt="{{imageAlt}}" class="doboard_task_widget-lightbox-image">
            </div>
            <button class="doboard_task_widget-lightbox-close doboard_task_widget_cursor-pointer" title="Close">
                <img src="{{buttonCloseScreen}}" alt="Close">
            </button>
        </div>
    `;
    }

    static finishedTasksSection() {
        return `
<div class="doboard_task_widget-finished_tasks_section">
    <div class="doboard_task_widget-finished_tasks_header" id="finishedTasksHeader">
        <span class="doboard_task_widget-finished_tasks_title">Finished spots {{finishedCount}}</span>
        <span class="doboard_task_widget-finished_tasks_chevron">
       <img src="{{iconFinishedTitle}}"  alt="">
        </span>
    </div>
    <div class="doboard_task_widget-finished_tasks_container" id="finishedTasksContainer">
        {{finishedTasksContent}}
    </div>
</div>
`;
    }

}

class SpotFixSVGLoader {
    static loadSVG(svgName) {
        const svgMethod = this[svgName];

        if (typeof svgMethod !== 'function') {
            throw new Error(`Template method '${svgName}' not found`);
        }

        return svgMethod.call(this).trim();
    }

    static getAsRawSVG(svgName) {
        return this.loadSVG(svgName);
    }

    static getAsDataURI(svgName) {
        const svg = this.loadSVG(svgName);
        return this.svgToDataURI(svg);
    }

    static svgToDataURI(svgString) {
        const bytes = new TextEncoder().encode(svgString);
        const baseBtoa = btoa(String.fromCharCode(...bytes));
        return `data:image/svg+xml;base64,${baseBtoa}`;
    }

    static chevronBack() {
        return `
<svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 13L1 7L7 1" stroke="#252A2F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
    }

    static chevronBackDark() {
        return `
<svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 13L1 7L7 1" stroke="#252A2F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
    }

    static buttonCloseScreen() {
        return `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.9697 4.96967C16.2626 4.67678 16.7373 4.67678 17.0302 4.96967C17.3231 5.26257 17.3231 5.73734 17.0302 6.03022L12.0605 10.9999L17.0302 15.9697C17.3231 16.2626 17.3231 16.7373 17.0302 17.0302C16.7373 17.3231 16.2626 17.3231 15.9697 17.0302L10.9999 12.0605L6.03022 17.0302C5.73734 17.3231 5.26257 17.3231 4.96967 17.0302C4.67678 16.7373 4.67678 16.2626 4.96967 15.9697L9.9394 10.9999L4.96967 6.03022C4.67678 5.73732 4.67678 5.26256 4.96967 4.96967C5.26256 4.67678 5.73732 4.67678 6.03022 4.96967L10.9999 9.9394L15.9697 4.96967Z" fill="#40484F"/>
</svg>
`;
    }

    static buttonSendMessage() {
        return `
<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="15" cy="15" r="15" fill="#22A475"/>
    <g clip-path="url(#clip0_458_94)">
        <path d="M22.3337 7.6665L13.167 16.8332" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M22.3337 7.6665L16.5003 24.3332L13.167 16.8332L5.66699 13.4998L22.3337 7.6665Z" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <defs>
        <clipPath id="clip0_458_94">
            <rect width="20" height="20" fill="white" transform="translate(4 6)"/>
        </clipPath>
    </defs>
</svg>`;
    }

    static buttonPaperClip() {
        return `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.4393 11.0499L12.2493 20.2399C11.1235 21.3658 9.5965 21.9983 8.00431 21.9983C6.41213 21.9983 4.88516 21.3658 3.75931 20.2399C2.63347 19.1141 2.00098 17.5871 2.00098 15.9949C2.00098 14.4027 2.63347 12.8758 3.75931 11.7499L12.9493 2.55992C13.6999 1.80936 14.7179 1.3877 15.7793 1.3877C16.8408 1.3877 17.8588 1.80936 18.6093 2.55992C19.3599 3.31048 19.7815 4.32846 19.7815 5.38992C19.7815 6.45138 19.3599 7.46936 18.6093 8.21992L9.40931 17.4099C9.03403 17.7852 8.52504 17.996 7.99431 17.996C7.46359 17.996 6.95459 17.7852 6.57931 17.4099C6.20403 17.0346 5.9932 16.5256 5.9932 15.9949C5.9932 15.4642 6.20403 14.9552 6.57931 14.5799L15.0693 6.09992" stroke="#707A83" stroke-width="1.71429" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
    }

    static logoDoBoardGreen() {
        return `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M12.3435 1.87294e-10H0V24H7.04064H12.3435C27.8855 24 27.8855 -7.7417e-05 12.3435 1.87294e-10ZM7.04064 24C3.18002 24 0.0503678 20.7764 0.0503678 16.8C0.0503678 12.8236 3.18002 9.6 7.04064 9.6C10.9012 9.6 14.0309 12.8236 14.0309 16.8C14.0309 20.7764 10.9012 24 7.04064 24Z" fill="#1C7857"/>
</svg>`;
    }

    static logoDoBoardWrap() {
        return `
<svg width="71" height="72" viewBox="0 0 71 72" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.113132 71.1182L0.109378 35.8851C0.106353 28.9195 2.16921 22.1096 6.03703 16.3165C9.90485 10.5235 15.4039 6.00773 21.8385 3.34038C28.2731 0.673036 35.3543 -0.0260367 42.1862 1.33159C49.0182 2.68922 55.2941 6.04255 60.22 10.9674C65.1459 15.8923 68.5006 22.1675 69.8597 28.9991C71.2188 35.8308 70.5212 42.9121 67.8552 49.3473C65.1893 55.7825 60.6746 61.2825 54.8824 65.1515C49.0903 69.0206 42.2807 71.0849 35.3151 71.0834L0.113132 71.1182Z" fill="#1C7857"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M37.5152 20H19V56H29.561H37.5152C60.8283 56 60.8283 19.9999 37.5152 20ZM29.561 56C23.77 56 19.0756 51.1647 19.0756 45.2C19.0756 39.2353 23.77 34.4 29.561 34.4C35.3519 34.4 40.0463 39.2353 40.0463 45.2C40.0463 51.1647 35.3519 56 29.561 56Z" fill="white"/>
</svg>`;
    }

    static iconSpotPublic() {
        return `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.0008 3.00027C7.17178 2.96187 2.97093 7.00382 3.00088 12.0003C2.91808 17.8096 8.71723 22.2578 14.3059 20.7002C24.3554 17.8039 22.5675 3.27107 12.0008 3.00027ZM17.2508 14.9653C16.9608 17.0153 15.9608 18.4703 14.8258 19.4853C14.6508 19.5503 14.4758 19.6103 14.2958 19.6603C14.1558 17.2853 13.0958 16.9203 12.0608 16.5603C10.7322 16.2243 9.99648 15.2916 9.96088 14.0202C9.89083 13.3953 9.82083 12.7453 9.14083 12.2903C8.43083 11.8203 7.81583 11.7753 7.27078 11.7303C6.62578 11.6803 6.15578 11.6453 5.71578 10.8753C4.81578 9.30527 5.90578 7.25027 7.28578 5.54027C8.61078 4.57527 10.2408 4.00027 12.0008 4.00027C12.8538 3.90392 14.0209 4.33902 14.2658 5.08032C14.5767 5.92247 13.1037 6.60767 12.7758 7.39027C12.4607 8.02027 12.6508 8.49527 12.7908 8.84027C12.9208 9.16027 12.9258 9.22027 12.8258 9.32527C12.5558 9.59027 12.1558 9.42527 11.5258 9.13527C10.8908 8.84527 10.1708 8.51527 9.42078 8.76527C7.72903 9.29942 8.01078 11.1962 9.50078 11.2503C9.94588 11.2463 10.8294 10.9818 11.1558 11.2353C11.1958 11.2703 11.2508 11.3353 11.2508 11.5003C11.3243 12.6158 12.6735 12.6987 13.6107 12.2253C14.4508 11.8053 14.5508 11.9053 15.3258 12.6752C16.081 13.5538 17.4843 13.5449 17.2508 14.9653Z" fill="#252A2F"/>
</svg>`;
    }

    static iconSpotPrivate() {
        return `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.0008 2.99978C7.17178 2.96138 2.97093 7.00333 3.00088 11.9998C2.91808 17.8091 8.71723 22.2573 14.3059 20.6997C24.3554 17.8034 22.5675 3.27058 12.0008 2.99978ZM17.2508 14.9648C16.9608 17.0148 15.9608 18.4698 14.8258 19.4848C14.6508 19.5498 14.4758 19.6098 14.2958 19.6598C14.1558 17.2848 13.0958 16.9198 12.0608 16.5598C10.7322 16.2238 9.99648 15.2911 9.96088 14.0197C9.89083 13.3948 9.82083 12.7448 9.14083 12.2898C8.43083 11.8198 7.81583 11.7748 7.27078 11.7298C6.62578 11.6798 6.15578 11.6448 5.71578 10.8748C4.81578 9.30478 5.90578 7.24978 7.28578 5.53978C8.61078 4.57478 10.2408 3.99978 12.0008 3.99978C12.8538 3.90343 14.0209 4.33853 14.2658 5.07983C14.5767 5.92198 13.1037 6.60718 12.7758 7.38978C12.4607 8.01978 12.6508 8.49478 12.7908 8.83978C12.9208 9.15978 12.9258 9.21978 12.8258 9.32478C12.5558 9.58978 12.1558 9.42478 11.5258 9.13478C10.8908 8.84478 10.1708 8.51478 9.42078 8.76478C7.72903 9.29893 8.01078 11.1957 9.50078 11.2498C9.94588 11.2458 10.8294 10.9813 11.1558 11.2348C11.1958 11.2698 11.2508 11.3348 11.2508 11.4998C11.3243 12.6153 12.6735 12.6982 13.6107 12.2248C14.4508 11.8048 14.5508 11.9048 15.3258 12.6747C16.081 13.5533 17.4843 13.5444 17.2508 14.9648Z" fill="#252A2F"/>
<path d="M4.5001 20.5L21.5 4.5" stroke="white" stroke-width="1.5"/>
<line x1="3.08787" y1="19.8516" x2="21.0879" y2="3.05161" stroke="#252A2F" stroke-width="1.5"/>
</svg>`;
    }

    static iconSpotWidgetWrapPencil() {
        return `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17 2.99981C17.2626 2.73717 17.5744 2.52883 17.9176 2.38669C18.2608 2.24455 18.6286 2.17139 19 2.17139C19.3714 2.17139 19.7392 2.24455 20.0824 2.38669C20.4256 2.52883 20.7374 2.73717 21 2.99981C21.2626 3.26246 21.471 3.57426 21.6131 3.91742C21.7553 4.26058 21.8284 4.62838 21.8284 4.99981C21.8284 5.37125 21.7553 5.73905 21.6131 6.08221C21.471 6.42537 21.2626 6.73717 21 6.99981L7.5 20.4998L2 21.9998L3.5 16.4998L17 2.99981Z" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
    }

    static iconLinkChain() {
        return `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.25 5.25H13.5C13.9925 5.25 14.4801 5.347 14.9351 5.53545C15.39 5.72391 15.8034 6.00013 16.1517 6.34835C16.4999 6.69657 16.7761 7.10997 16.9645 7.56494C17.153 8.01991 17.25 8.50754 17.25 9C17.25 9.49246 17.153 9.98009 16.9645 10.4351C16.7761 10.89 16.4999 11.3034 16.1517 11.6517C15.8034 11.9999 15.39 12.2761 14.9351 12.4645C14.4801 12.653 13.9925 12.75 13.5 12.75H11.25M6.75 12.75H4.5C4.00754 12.75 3.51991 12.653 3.06494 12.4645C2.60997 12.2761 2.19657 11.9999 1.84835 11.6517C1.14509 10.9484 0.75 9.99456 0.75 9C0.75 8.00544 1.14509 7.05161 1.84835 6.34835C2.55161 5.64509 3.50544 5.25 4.5 5.25H6.75" stroke="#707A83" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6 9H12" stroke="#707A83" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
    }

    static iconLinkChainDark() {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.25 5.25H13.5C13.9925 5.25 14.4801 5.347 14.9351 5.53545C15.39 5.72391 15.8034 6.00013 16.1517 6.34835C16.4999 6.69657 16.7761 7.10997 16.9645 7.56494C17.153 8.01991 17.25 8.50754 17.25 9C17.25 9.49246 17.153 9.98009 16.9645 10.4351C16.7761 10.89 16.4999 11.3034 16.1517 11.6517C15.8034 11.9999 15.39 12.2761 14.9351 12.4645C14.4801 12.653 13.9925 12.75 13.5 12.75H11.25M6.75 12.75H4.5C4.00754 12.75 3.51991 12.653 3.06494 12.4645C2.60997 12.2761 2.19657 11.9999 1.84835 11.6517C1.14509 10.9484 0.75 9.99456 0.75 9C0.75 8.00544 1.14509 7.05161 1.84835 6.34835C2.55161 5.64509 3.50544 5.25 4.5 5.25H6.75" stroke="#252A2F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6 9H12" stroke="#252A2F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
    }

    static iconCrossedLinkChain() {
        return `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.6657 5.39373C14.2155 5.54701 14.703 5.78092 15.1156 6.14467C16.2935 7.18248 16.7332 8.48607 16.3235 9.99498C15.9138 11.5025 14.8793 12.4137 13.3357 12.7006C12.6199 12.8337 11.8891 12.7681 11.1663 12.7494C10.7384 12.7386 10.4604 12.3739 10.4857 11.9501C10.5091 11.5592 10.834 11.2658 11.2521 11.2634C11.7373 11.2606 12.2224 11.2648 12.7076 11.2625C13.842 11.2573 14.8212 10.415 14.9459 9.3392C15.0855 8.13357 14.3693 7.0981 13.2082 6.82576C12.926 6.75967 12.6391 6.7756 12.3532 6.77279C12.3096 6.77232 12.2754 6.78404 12.244 6.81545C11.7687 7.28982 11.2929 7.76326 10.781 8.27326C11.051 8.27326 11.2746 8.27326 11.4982 8.27326C11.6562 8.27326 11.8137 8.26998 11.9716 8.2742C12.3996 8.28451 12.7216 8.60185 12.7259 9.01295C12.7301 9.42873 12.4024 9.7592 11.9651 9.76201C11.1293 9.76717 10.2935 9.76576 9.45774 9.76107C9.34336 9.7606 9.26274 9.79342 9.18258 9.87451C8.62383 10.4398 8.06086 11.0009 7.49742 11.5615C7.43555 11.6234 7.40649 11.6703 7.4393 11.7678C7.60571 12.2633 7.27242 12.7658 6.74414 12.7498C6.38883 12.739 6.16852 12.8797 5.93696 13.1154C4.90524 14.1664 3.85946 15.2033 2.81602 16.2429C2.47336 16.5847 1.97836 16.5814 1.68539 16.2434C1.45102 15.9729 1.43977 15.5736 1.66008 15.2914C1.69571 15.2454 1.73789 15.2042 1.77914 15.1629C6.22617 10.7159 10.6737 6.26982 15.1184 1.82138C15.3481 1.59123 15.6059 1.47826 15.9241 1.56779C16.4398 1.7131 16.6329 2.33232 16.2991 2.75232C16.2485 2.81607 16.1885 2.87279 16.1309 2.93045C15.3171 3.7442 14.5029 4.55795 13.6662 5.3942L13.6657 5.39373Z" fill="#707A83"/>
<path d="M5.9074 5.27293C6.17036 5.27293 6.43333 5.27011 6.6963 5.27339C7.16083 5.27949 7.48615 5.59589 7.4824 6.03277C7.47865 6.45933 7.14958 6.77011 6.69583 6.77152C6.21677 6.77339 5.73771 6.77058 5.25865 6.77246C4.28318 6.77621 3.4413 7.36824 3.1249 8.26964C2.8038 9.18464 3.08974 10.169 3.86318 10.7831C3.95412 10.8553 3.9649 10.8895 3.87771 10.9729C3.59552 11.2439 3.3138 11.5167 3.04896 11.8045C2.9313 11.9325 2.86615 11.9146 2.74849 11.8101C0.814896 10.094 1.19224 6.93605 3.47833 5.71683C4.07974 5.39621 4.7224 5.26214 5.39974 5.27199C5.56896 5.27433 5.73865 5.27199 5.90787 5.27199L5.9074 5.27293Z" fill="#707A83"/>
<path d="M6.56685 8.2857C6.18528 8.66586 5.82763 9.01883 5.4756 9.37742C5.39591 9.45851 5.36544 9.44117 5.31903 9.35023C5.102 8.92273 5.36638 8.3607 5.83981 8.2918C6.06622 8.25851 6.30153 8.28617 6.56685 8.28617V8.2857Z" fill="#707A83"/>
</svg>
`;}

    static iconEllipsesMore() {
        return `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M10.999 15.75C11.9193 15.7502 12.665 16.4966 12.665 17.417C12.6649 18.3372 11.9192 19.0828 10.999 19.083C10.0788 19.0828 9.33221 18.3372 9.33203 17.417C9.33203 16.4966 10.0787 15.7502 10.999 15.75ZM10.999 17.25C10.9071 17.2502 10.832 17.3251 10.832 17.417C10.8322 17.5088 10.9072 17.5828 10.999 17.583C11.0908 17.5828 11.1649 17.5088 11.165 17.417C11.165 17.3251 11.0909 17.2502 10.999 17.25Z" fill="#40484F"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M10.999 9.33398C11.9193 9.33416 12.665 10.0806 12.665 11.001C12.6649 11.9212 11.9192 12.6668 10.999 12.667C10.0788 12.6668 9.33221 11.9212 9.33203 11.001C9.33203 10.0806 10.0787 9.33417 10.999 9.33398ZM10.999 10.834C10.9071 10.8342 10.832 10.909 10.832 11.001C10.8322 11.0928 10.9072 11.1668 10.999 11.167C11.0908 11.1668 11.1649 11.0928 11.165 11.001C11.165 10.909 11.0909 10.8342 10.999 10.834Z" fill="#40484F"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M10.999 2.91602C11.9193 2.91619 12.665 3.66264 12.665 4.58301C12.6649 5.50322 11.9192 6.24885 10.999 6.24902C10.0788 6.24884 9.33221 5.50322 9.33203 4.58301C9.33203 3.66265 10.0787 2.9162 10.999 2.91602ZM10.999 4.41602C10.9071 4.4162 10.832 4.49107 10.832 4.58301C10.8322 4.67479 10.9072 4.74884 10.999 4.74902C11.0908 4.74885 11.1649 4.6748 11.165 4.58301C11.165 4.49107 11.0909 4.41619 10.999 4.41602Z" fill="#40484F"/>
</svg>`;
    }

    static iconAvatar() {
        return `<svg viewBox="0 0 128 128" version="1.1" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="xxlarge">
    <g>
        <circle cx="64" cy="64" r="64" fill="#c1c7d0" />
        <g>
            <path fill="#fff"
                d="M103,102.1388 C93.094,111.92 79.3504,118 64.1638,118 C48.8056,118 34.9294,111.768 25,101.7892 L25,95.2 C25,86.8096 31.981,80 40.6,80 L87.4,80 C96.019,80 103,86.8096 103,95.2 L103,102.1388 Z" />
            <path fill="#fff"
                d="M63.9961647,24 C51.2938136,24 41,34.2938136 41,46.9961647 C41,59.7061864 51.2938136,70 63.9961647,70 C76.6985159,70 87,59.7061864 87,46.9961647 C87,34.2938136 76.6985159,24 63.9961647,24" />
        </g>
    </g>
</svg>
`;
    }

    static iconEye() {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.2194 15.0246C16.2119 17.3608 14.3025 19.2659 11.9713 19.2627C9.62876 19.2596 7.71314 17.3327 7.72876 14.9952C7.74439 12.6571 9.66064 10.7565 11.9888 10.7696C14.3275 10.7827 16.2269 12.6933 16.2194 15.0246Z" fill="#252A2F"/>
<path d="M5.06499 9.76998C4.65374 9.05685 4.24999 8.36435 3.85312 7.66748C3.67124 7.3481 3.71062 7.00623 3.94249 6.7581C4.16437 6.5206 4.53687 6.44123 4.81999 6.60935C4.96 6.69248 5.08749 6.82748 5.17249 6.9681C5.54249 7.58185 5.89374 8.20685 6.25249 8.82685C6.29124 8.89373 6.33249 8.95873 6.38124 9.03873C7.91124 8.2956 9.52062 7.87935 11.2256 7.76685C11.2256 7.02498 11.2237 6.3006 11.2262 5.57685C11.2275 5.1956 11.4331 4.90873 11.7619 4.81435C12.25 4.67435 12.715 5.02185 12.7212 5.54435C12.7287 6.19185 12.7231 6.83873 12.7231 7.48623C12.7231 7.57123 12.7231 7.6556 12.7231 7.76623C14.4225 7.87873 16.0331 8.28998 17.5725 9.04185C17.6937 8.83248 17.8094 8.63123 17.9256 8.4306C18.2144 7.93185 18.5 7.4306 18.7925 6.93435C19.0269 6.53685 19.465 6.40935 19.8331 6.6231C20.2019 6.83685 20.3137 7.27998 20.0875 7.67935C19.7337 8.3031 19.3719 8.92123 19.0144 9.54248C18.9725 9.6156 18.9337 9.68998 18.8969 9.7581C19.3437 10.1037 19.8069 10.4119 20.2106 10.785C20.9894 11.5037 21.74 12.2537 22.4906 13.0025C22.7912 13.3025 22.77 13.7669 22.4775 14.0531C22.1831 14.3406 21.7362 14.3456 21.4262 14.0437C20.8787 13.5106 20.3506 12.9581 19.8 12.4275C17.8019 10.5012 15.4112 9.42373 12.6444 9.27498C9.33875 9.09748 6.47437 10.1775 4.08812 12.4875C3.57249 12.9862 3.07062 13.4994 2.56437 14.0075C2.35687 14.2156 2.11374 14.3156 1.82187 14.2462C1.26124 14.1144 1.04187 13.4231 1.45249 13.01C2.56687 11.8887 3.62624 10.7037 4.97562 9.84185C5.00124 9.8256 5.02312 9.80435 5.06499 9.76998Z" fill="#252A2F"/>
</svg>
`;
    }

    static iconDoor() {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22.9287 10.734C22.882 10.6222 22.8151 10.5204 22.7298 10.4352L19.9807 7.68609C19.6223 7.32859 19.043 7.32859 18.6846 7.68609C18.3262 8.04449 18.3262 8.62474 18.6846 8.98224L19.8698 10.1675H14.7493C14.2424 10.1675 13.8326 10.5781 13.8326 11.0841C13.8326 11.5901 14.2424 12.0008 14.7493 12.0008H19.8698L18.6845 13.186C18.3261 13.5444 18.3261 14.1247 18.6845 14.4822C18.8633 14.6618 19.0979 14.7508 19.3326 14.7508C19.5673 14.7508 19.802 14.6619 19.9807 14.4822L22.7298 11.7331C22.8151 11.6487 22.882 11.547 22.9287 11.4343C23.0213 11.2107 23.0213 10.9577 22.9287 10.734Z" fill="#252A2F"/>
<path d="M16.5823 13.8333C16.0754 13.8333 15.6656 14.244 15.6656 14.75V19.3333H11.999V4.66665C11.999 4.2624 11.7332 3.9049 11.3454 3.78849L8.16181 2.83334H15.6656V7.41668C15.6656 7.92268 16.0754 8.33333 16.5823 8.33333C17.0892 8.33333 17.4989 7.92268 17.4989 7.41668V1.91669C17.4989 1.41065 17.0892 1 16.5823 1H1.91567C1.88267 1 1.85333 1.01375 1.82127 1.0174C1.77817 1.022 1.73877 1.0293 1.69752 1.0394C1.60127 1.06415 1.51417 1.10175 1.43262 1.15305C1.41247 1.1659 1.38772 1.1668 1.36847 1.18146C1.36108 1.187 1.35833 1.1971 1.35098 1.2026C1.25108 1.2814 1.16768 1.37765 1.10718 1.49225C1.09433 1.517 1.09158 1.5436 1.08152 1.56925C1.05218 1.6389 1.02012 1.70675 1.00912 1.78375C1.00452 1.81125 1.01277 1.8369 1.01187 1.8635C1.01097 1.88185 0.999023 1.89835 0.999023 1.91665V20.25C0.999023 20.6872 1.30793 21.0631 1.73602 21.1483L10.9027 22.9817C10.9623 22.9945 11.0228 23 11.0823 23C11.2922 23 11.4985 22.9276 11.6635 22.7919C11.8752 22.6178 11.999 22.3583 11.999 22.0833V21.1667H16.5823C17.0892 21.1667 17.4989 20.756 17.4989 20.25V14.75C17.4989 14.244 17.0892 13.8333 16.5823 13.8333Z" fill="#252A2F"/>
</svg>
`;
    }

    static iconPlus() {
        return `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.001 3.83398C11.4152 3.83398 11.751 4.16977 11.751 4.58398V10.25H17.417C17.8312 10.25 18.167 10.5858 18.167 11C18.167 11.4142 17.8312 11.75 17.417 11.75H11.751V17.417C11.751 17.8312 11.4152 18.167 11.001 18.167C10.5868 18.167 10.251 17.8312 10.251 17.417V11.75H4.58398C4.16993 11.7498 3.83398 11.4141 3.83398 11C3.83398 10.5859 4.16993 10.2502 4.58398 10.25H10.251V4.58398C10.251 4.16977 10.5868 3.83398 11.001 3.83398Z" fill="#40484F"/>
</svg>
`;
    }

    static iconMaximize() {
        return `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.63672 12.3037C8.92963 12.011 9.40443 12.0109 9.69727 12.3037C9.98994 12.5966 9.98994 13.0714 9.69727 13.3643L4.56152 18.5H8.25C8.66421 18.5 9 18.8358 9 19.25C9 19.6642 8.66421 20 8.25 20H2.75977C2.749 20.0001 2.7383 19.9984 2.72754 19.998C2.69535 19.9971 2.66386 19.9941 2.63281 19.9893C2.57352 19.9799 2.51508 19.965 2.45898 19.9414C2.45227 19.9386 2.44606 19.9347 2.43945 19.9316C2.36011 19.8955 2.28501 19.8465 2.21973 19.7812C2.16187 19.7234 2.118 19.6571 2.08301 19.5879C2.07453 19.5712 2.06388 19.5555 2.05664 19.5381C2.03549 19.4869 2.02106 19.4337 2.01172 19.3799C2.00434 19.3377 2 19.2943 2 19.25V13.75C2 13.3358 2.33579 13 2.75 13C3.16421 13 3.5 13.3358 3.5 13.75V17.4404L8.63672 12.3037Z" fill="#40484F"/>
<path d="M19.25 2C19.295 2 19.339 2.00413 19.3818 2.01172C19.3874 2.0127 19.3929 2.01354 19.3984 2.01465C19.4118 2.01733 19.4244 2.02298 19.4375 2.02637C19.4707 2.03493 19.5041 2.04345 19.5361 2.05664C19.5653 2.06868 19.592 2.08512 19.6191 2.10059C19.6763 2.13308 19.7315 2.17101 19.7803 2.21973C19.8363 2.27581 19.8785 2.34035 19.9131 2.40723C19.9227 2.42583 19.9343 2.44342 19.9424 2.46289C19.9631 2.5129 19.9779 2.56458 19.9873 2.61719C19.995 2.66035 20 2.70462 20 2.75V8.25C20 8.66421 19.6642 9 19.25 9C18.8358 9 18.5 8.66421 18.5 8.25V4.56055L13.3633 9.69727C13.0704 9.98977 12.5955 9.98989 12.3027 9.69727C12.0101 9.40447 12.0102 8.92958 12.3027 8.63672L17.4395 3.5H13.75C13.3358 3.5 13 3.16421 13 2.75C13 2.33579 13.3358 2 13.75 2H19.25Z" fill="#40484F"/>
</svg>
`;
    }

    static iconMinimize() {
        return `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.16683 12.0838C9.24115 12.0839 9.31195 12.0978 9.37972 12.118C9.40445 12.1254 9.42993 12.1305 9.45394 12.1405C9.47135 12.1477 9.48703 12.1584 9.50375 12.1669C9.57293 12.2018 9.63931 12.2458 9.69711 12.3036C9.75013 12.3567 9.79027 12.4175 9.82406 12.4803C9.83586 12.5022 9.84863 12.5236 9.85824 12.5467C9.87898 12.5968 9.89472 12.6483 9.90414 12.701C9.91183 12.7441 9.91683 12.7886 9.91683 12.8338V18.3338C9.91671 18.7478 9.58075 19.0836 9.16683 19.0838C8.75269 19.0838 8.41695 18.748 8.41683 18.3338V14.6444L3.28011 19.7811C2.98732 20.0737 2.51242 20.0736 2.21957 19.7811C1.92674 19.4883 1.92688 19.0135 2.21957 18.7206L7.35629 13.5838H3.66683C3.25269 13.5838 2.91695 13.248 2.91683 12.8338C2.91683 12.4196 3.25262 12.0838 3.66683 12.0838H9.16683Z" fill="#40484F"/>
<path d="M18.7196 2.21959C19.0125 1.92686 19.4873 1.92675 19.7801 2.21959C20.0728 2.51244 20.0728 2.98729 19.7801 3.28014L14.6444 8.41588H18.3328C18.7471 8.41588 19.0828 8.75166 19.0828 9.16588C19.0827 9.57999 18.747 9.91588 18.3328 9.91588H12.8426C12.8328 9.916 12.8231 9.91516 12.8133 9.9149C12.7751 9.91391 12.7376 9.9097 12.701 9.90318C12.6958 9.90225 12.6906 9.90129 12.6854 9.90025C12.6724 9.89765 12.6601 9.89277 12.6473 9.88951C12.5214 9.85731 12.4011 9.79562 12.3026 9.69713C12.2485 9.643 12.2078 9.58072 12.1737 9.51646C12.1626 9.49568 12.1496 9.47585 12.1405 9.45396C12.1194 9.40304 12.104 9.35034 12.0946 9.29674C12.0871 9.25424 12.0829 9.21052 12.0828 9.16588V3.66588C12.0828 3.25173 12.4187 2.91598 12.8328 2.91588C13.2471 2.91588 13.5828 3.25166 13.5828 3.66588V7.35631L18.7196 2.21959Z" fill="#40484F"/>
</svg>
`;
    }

    static iconMarker() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><image href="data:image/png;base64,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" 
height="100%" width="100%"/></svg>`;
    }

    static iconPublic() {
        return `<svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.18778 0.00027617C4.25843 -0.0388043 -0.0296776 4.07477 0.000894517 9.15975C-0.0836253 15.072 5.83598 19.5991 11.5408 18.0138C21.799 15.0662 19.974 0.275875 9.18778 0.00027617ZM14.5468 12.1773C14.2508 14.2636 13.23 15.7444 12.0715 16.7774C11.8928 16.8435 11.7142 16.9046 11.5304 16.9555C11.3875 14.5384 10.3055 14.1669 9.24903 13.8005C7.89278 13.4586 7.1418 12.5094 7.10546 11.2155C7.03395 10.5795 6.9625 9.91795 6.26838 9.45489C5.54363 8.97661 4.91585 8.93076 4.35948 8.88496C3.70109 8.83408 3.22132 8.79846 2.77219 8.01482C1.85349 6.417 2.96613 4.32558 4.37479 2.58528C5.72732 1.60318 7.39117 1.018 9.18773 1.018C10.0584 0.919938 11.2498 1.36275 11.4998 2.11718C11.8171 2.97426 10.3135 3.6716 9.97883 4.46806C9.65723 5.10923 9.85123 5.59264 9.99414 5.94376C10.1268 6.26943 10.1319 6.33049 10.0299 6.43735C9.75426 6.70705 9.34595 6.53912 8.70286 6.24398C8.05467 5.94885 7.31972 5.613 6.55414 5.86743C4.82725 6.41104 5.11485 8.3414 6.6358 8.39651C7.09015 8.39244 7.992 8.12325 8.32518 8.38119C8.36601 8.41681 8.42215 8.48297 8.42215 8.65089C8.49723 9.78616 9.8744 9.87053 10.8311 9.38874C11.6886 8.9613 11.7907 9.06307 12.5818 9.84666C13.3527 10.7408 14.7852 10.7317 14.5468 12.1773Z" fill="#707A83"/>
</svg>`
    }

    static iconPublicSmall() {
        return `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.75062 0.000203522C3.12883 -0.0285965 -0.0218053 3.00287 0.000657237 6.7502C-0.0614428 11.1072 4.28792 14.4434 8.47944 13.2751C16.0166 11.1029 14.6756 0.203304 6.75062 0.000203522ZM10.6881 8.97395C10.4706 10.5115 9.72062 11.6027 8.86937 12.364C8.73812 12.4127 8.60687 12.4577 8.47187 12.4952C8.36687 10.714 7.57187 10.4402 6.79562 10.1702C5.79913 9.91824 5.24736 9.21868 5.22066 8.26517C5.16812 7.79645 5.11562 7.30895 4.60562 6.9677C4.07312 6.61524 3.61187 6.58145 3.20308 6.5477C2.71933 6.5102 2.36683 6.48395 2.03683 5.90645C1.36183 4.72895 2.17933 3.1877 3.21433 1.9052C4.20808 1.18145 5.43058 0.750203 6.75058 0.750203C7.39033 0.677941 8.26566 1.00427 8.44933 1.56024C8.68251 2.19185 7.57776 2.70575 7.33183 3.2927C7.09554 3.7652 7.23808 4.12145 7.34308 4.3802C7.44058 4.6202 7.44433 4.6652 7.36933 4.74395C7.16683 4.9427 6.86683 4.81895 6.39433 4.60145C5.91808 4.38395 5.37808 4.13645 4.81558 4.32395C3.54677 4.72457 3.75808 6.14713 4.87558 6.18774C5.20941 6.18474 5.87203 5.98637 6.11683 6.17645C6.14683 6.2027 6.18808 6.25145 6.18808 6.3752C6.24324 7.21183 7.25511 7.274 7.95805 6.91895C8.58808 6.60395 8.66308 6.67895 9.24433 7.25642C9.81073 7.91537 10.8632 7.90865 10.6881 8.97395Z" fill="#BBC7D1"/>
</svg>`
    }

    static iconLockSmall() {
        return `<svg width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 0C6.99456 0 7.94839 0.395088 8.65165 1.09835C9.35491 1.80161 9.75 2.75544 9.75 3.75V6C10.3467 6 10.919 6.23705 11.341 6.65901C11.7629 7.08097 12 7.65326 12 8.25V12.75C12 13.3467 11.7629 13.919 11.341 14.341C10.919 14.7629 10.3467 15 9.75 15H2.25C1.65326 15 1.08097 14.7629 0.65901 14.341C0.237053 13.919 0 13.3467 0 12.75V8.25C0 7.65326 0.237053 7.08097 0.65901 6.65901C1.08097 6.23705 1.65326 6 2.25 6V3.75C2.25 2.75544 2.64509 1.80161 3.34835 1.09835C4.05161 0.395088 5.00544 0 6 0ZM6 9C5.62157 8.99988 5.25707 9.14281 4.97959 9.40012C4.7021 9.65744 4.53213 10.0101 4.50375 10.3875L4.5 10.5C4.5 10.7967 4.58797 11.0867 4.7528 11.3334C4.91762 11.58 5.15189 11.7723 5.42597 11.8858C5.70006 11.9994 6.00166 12.0291 6.29264 11.9712C6.58361 11.9133 6.85088 11.7704 7.06066 11.5607C7.27044 11.3509 7.4133 11.0836 7.47118 10.7926C7.52906 10.5017 7.49935 10.2001 7.38582 9.92597C7.27229 9.65189 7.08003 9.41762 6.83335 9.2528C6.58668 9.08797 6.29667 9 6 9ZM6 1.5C5.40326 1.5 4.83097 1.73705 4.40901 2.15901C3.98705 2.58097 3.75 3.15326 3.75 3.75V6H8.25V3.75C8.25 3.15326 8.01295 2.58097 7.59099 2.15901C7.16903 1.73705 6.59674 1.5 6 1.5Z" fill="#BBC7D1"/>
</svg>`
    }

    static iconLockDark() {
        return `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 1.5C9.99456 1.5 10.9484 1.89509 11.6517 2.59835C12.3549 3.30161 12.75 4.25544 12.75 5.25V7.5C13.3467 7.5 13.919 7.73705 14.341 8.15901C14.7629 8.58097 15 9.15326 15 9.75V14.25C15 14.8467 14.7629 15.419 14.341 15.841C13.919 16.2629 13.3467 16.5 12.75 16.5H5.25C4.65326 16.5 4.08097 16.2629 3.65901 15.841C3.23705 15.419 3 14.8467 3 14.25V9.75C3 9.15326 3.23705 8.58097 3.65901 8.15901C4.08097 7.73705 4.65326 7.5 5.25 7.5V5.25C5.25 4.25544 5.64509 3.30161 6.34835 2.59835C7.05161 1.89509 8.00544 1.5 9 1.5ZM9 10.5C8.62157 10.4999 8.25707 10.6428 7.97959 10.9001C7.7021 11.1574 7.53213 11.5101 7.50375 11.8875L7.5 12C7.5 12.2967 7.58797 12.5867 7.7528 12.8334C7.91762 13.08 8.15189 13.2723 8.42597 13.3858C8.70006 13.4994 9.00166 13.5291 9.29264 13.4712C9.58361 13.4133 9.85088 13.2704 10.0607 13.0607C10.2704 12.8509 10.4133 12.5836 10.4712 12.2926C10.5291 12.0017 10.4994 11.7001 10.3858 11.426C10.2723 11.1519 10.08 10.9176 9.83335 10.7528C9.58668 10.588 9.29667 10.5 9 10.5ZM9 3C8.40326 3 7.83097 3.23705 7.40901 3.65901C6.98705 4.08097 6.75 4.65326 6.75 5.25V7.5H11.25V5.25C11.25 4.65326 11.0129 4.08097 10.591 3.65901C10.169 3.23705 9.59674 3 9 3Z" fill="#707A83"/>
</svg>`}

    static iconPublicDark() {
        return `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.75062 0.000203522C3.12883 -0.0285965 -0.0218053 3.00287 0.000657237 6.7502C-0.0614428 11.1072 4.28792 14.4434 8.47944 13.2751C16.0166 11.1029 14.6756 0.203304 6.75062 0.000203522ZM10.6881 8.97395C10.4706 10.5115 9.72062 11.6027 8.86937 12.364C8.73812 12.4127 8.60687 12.4577 8.47187 12.4952C8.36687 10.714 7.57187 10.4402 6.79562 10.1702C5.79913 9.91824 5.24736 9.21868 5.22066 8.26517C5.16812 7.79645 5.11562 7.30895 4.60562 6.9677C4.07312 6.61524 3.61187 6.58145 3.20308 6.5477C2.71933 6.5102 2.36683 6.48395 2.03683 5.90645C1.36183 4.72895 2.17933 3.1877 3.21433 1.9052C4.20808 1.18145 5.43058 0.750203 6.75058 0.750203C7.39033 0.677941 8.26566 1.00427 8.44933 1.56024C8.68251 2.19185 7.57776 2.70575 7.33183 3.2927C7.09554 3.7652 7.23808 4.12145 7.34308 4.3802C7.44058 4.6202 7.44433 4.6652 7.36933 4.74395C7.16683 4.9427 6.86683 4.81895 6.39433 4.60145C5.91808 4.38395 5.37808 4.13645 4.81558 4.32395C3.54677 4.72457 3.75808 6.14713 4.87558 6.18774C5.20941 6.18474 5.87203 5.98637 6.11683 6.17645C6.14683 6.2027 6.18808 6.25145 6.18808 6.3752C6.24324 7.21183 7.25511 7.274 7.95805 6.91895C8.58808 6.60395 8.66308 6.67895 9.24433 7.25642C9.81073 7.91537 10.8632 7.90865 10.6881 8.97395Z" fill="#707A83"/>
</svg>`}

    static iconMute() {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.005 14.6501C16.4382 14.0995 16.7682 13.5163 16.8863 12.832C17.0863 11.6751 16.9025 10.6045 16.1838 9.64822C15.8788 9.24197 15.8969 8.74072 16.21 8.37947C16.5082 8.03447 17.0163 7.93697 17.4225 8.14572C17.5938 8.23322 17.7188 8.3701 17.8319 8.52135C18.6 9.5501 18.9488 10.7151 18.955 11.9888C18.9613 13.2876 18.6157 14.477 17.8325 15.527C17.7244 15.672 17.6082 15.812 17.4432 15.8895C17.3094 15.952 17.36 15.9976 17.4313 16.0676C17.7144 16.3463 18 16.6232 18.2725 16.9126C18.3925 17.0401 18.4469 17.0563 18.555 16.892C19.1538 15.9838 19.5588 14.997 19.7644 13.9326C20.1744 11.8101 19.9532 9.76635 18.9513 7.82947C18.7469 7.43447 18.4975 7.06822 18.2263 6.71635C17.8319 6.2051 17.8863 5.61197 18.355 5.24822C18.81 4.89447 19.4169 5.00197 19.8088 5.50447C21.06 7.1101 21.7169 8.9451 21.8982 10.9595C22.0907 13.0932 21.745 15.1307 20.77 17.0495C20.5513 17.4801 20.3088 17.8995 20.0057 18.2751C19.8638 18.4507 19.8925 18.5407 20.0438 18.6863C20.5882 19.2107 21.1232 19.7451 21.6494 20.2882C22.1938 20.8507 21.9707 21.7426 21.2363 21.9557C20.8532 22.067 20.5132 21.9695 20.2294 21.687C19.8538 21.3132 19.4794 20.9382 19.1044 20.5632C13.5269 14.9863 7.95378 9.40572 2.36753 3.83822C1.76378 3.23635 1.97503 2.30635 2.71065 2.09447C3.1244 1.9751 3.47065 2.1026 3.77065 2.40447C4.90815 3.54822 6.05378 4.68447 7.18878 5.83135C7.3369 5.98072 7.48565 6.02635 7.69253 6.04822C8.3619 6.11822 8.87878 5.87697 9.38753 5.45072C10.6594 4.38635 11.9732 3.37197 13.2657 2.33197C13.6125 2.0526 13.9832 1.9576 14.3925 2.14885C14.8132 2.3451 14.9719 2.70197 14.9713 3.15572C14.9682 6.56135 14.9713 9.96697 14.965 13.3726C14.965 13.5438 15.0144 13.6607 15.1363 13.777C15.4344 14.062 15.7194 14.3607 16.005 14.6501Z" fill="#252A2F"/>
<path d="M2.0035 12.0173C2.0035 11.0279 2.0035 10.0379 2.0035 9.04853C2.0035 8.13978 2.3535 7.38916 3.021 6.77728C3.1385 6.66916 3.20475 6.65041 3.33475 6.78041C7.171 10.6248 11.0122 14.4642 14.8547 18.3023C14.9385 18.386 14.9729 18.4692 14.9722 18.5879C14.9672 19.3748 14.9697 20.1617 14.9697 20.9485C14.9697 21.376 14.7941 21.7067 14.406 21.8942C14.0097 22.0854 13.6366 22.0135 13.2954 21.7404C11.886 20.6104 10.4716 19.4854 9.06662 18.3504C8.78037 18.1192 8.47912 18.001 8.10662 18.0054C7.086 18.0192 6.06537 18.0123 5.04412 18.0098C3.32037 18.0054 2.01537 16.7098 2.00412 14.986C1.99787 13.9967 2.00287 13.0067 2.00287 12.0173H2.0035Z" fill="#252A2F"/>
</svg>`}

    static iconHighlight() {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.9364 3.00011C14.7416 3.00322 14.5556 3.08202 14.4179 3.21984L4.87148 12.7662C4.7421 12.8965 4.665 13.0697 4.65477 13.253C4.64454 13.4363 4.7019 13.617 4.81598 13.7609L3.22073 15.3561C3.08007 15.4967 3.00102 15.6874 3.00098 15.8863V18.0074C3.001 18.2063 3.08002 18.3971 3.22067 18.5377C3.36132 18.6784 3.55207 18.7574 3.75098 18.7574H5.87213C6.07102 18.7574 6.26175 18.6784 6.40238 18.5377L7.9932 16.9469L8.0547 17.0084C8.1953 17.1485 8.38572 17.2272 8.58424 17.2272C8.78276 17.2272 8.97318 17.1485 9.11378 17.0084L18.6602 7.46347C18.8008 7.32281 18.8797 7.13208 18.8797 6.9332C18.8797 6.73432 18.8008 6.54358 18.6602 6.40292L15.48 3.21981C15.409 3.14876 15.3244 3.0927 15.2313 3.05496C15.1382 3.01721 15.0385 2.99855 14.9381 3.00009L14.9364 3.00011ZM14.9499 4.81066L17.071 6.93321L8.5851 15.4176L8.56035 15.3942C8.54855 15.3811 8.5363 15.3684 8.5236 15.3561L6.46403 13.2965L14.9499 4.81066Z" fill="#252A2F"/>
<path d="M12.8044 15.75C12.6056 15.75 12.4148 15.8291 12.2742 15.9697L8.52419 19.7197C8.41937 19.8246 8.34799 19.9583 8.31908 20.1037C8.29017 20.2492 8.30503 20.3999 8.36177 20.5369C8.41852 20.674 8.51461 20.7911 8.6379 20.8735C8.76119 20.9559 8.90614 20.9999 9.05444 21H20.2503C20.4492 21 20.64 20.921 20.7806 20.7803C20.9213 20.6397 21.0003 20.4489 21.0003 20.25V16.5C21.0003 16.3011 20.9213 16.1103 20.7806 15.9697C20.64 15.829 20.4492 15.75 20.2503 15.75H12.8044Z" fill="#252A2F"/>
</svg>`}

    static iconSendMessageGray() {
        return `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20.0693 0.0839539C21.2155 -0.316538 22.3165 0.784532 21.916 1.93073L15.2318 21.0302C14.7974 22.2689 13.0714 22.3389 12.5389 21.1397L9.31353 13.8834L13.8532 9.34265C14.0026 9.18225 14.084 8.97011 14.0801 8.75091C14.0763 8.53171 13.9875 8.32257 13.8325 8.16755C13.6774 8.01252 13.4683 7.92372 13.2491 7.91986C13.0299 7.91599 12.8178 7.99735 12.6574 8.14681L8.11657 12.6865L0.860336 9.4611C-0.338883 8.92749 -0.26781 7.20255 0.969766 6.76822L20.0693 0.0839539Z" fill="#BBC7D1"/>
</svg>`}


    /**
 * Get attachment icon based on file extension
 * @param {string} filename - The filename to check
 * @return {string} - Data URI of the appropriate icon
 */
static getAttachmentIcon(filename, fileUrl, thumbnailUrl) {
    if (!filename) {
        return SpotFixSVGLoader.getAsDataURI('iconAttachmentDefault');
    }

    const ext = filename.split('.').pop().toLowerCase();

    // Image files - return thumbnail or full image URL
    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg', 'ico'];
    if (imageExtensions.includes(ext)) {
        // Return thumbnail URL if available, otherwise full image URL
        return thumbnailUrl || fileUrl;
    }

    // Text files
    const txtExtensions = ['txt', 'md', 'rtf', 'log', 'csv'];
    if (txtExtensions.includes(ext)) {
        return SpotFixSVGLoader.getAsDataURI('iconAttachmentTxt');
    }

    // Document files
    const pdfExtensions = ['pdf', 'ppt', 'pptx'];
    if (pdfExtensions.includes(ext)) {
        return SpotFixSVGLoader.getAsDataURI('iconAttachmentPdf');
    }
    // Document files
    const docExtensions = ['doc', 'docx', 'odt'];
    if (docExtensions.includes(ext)) {
        return SpotFixSVGLoader.getAsDataURI('iconAttachmentDoc');
    }

    // Code files
    const codeExtensions = ['js', 'ts', 'jsx', 'tsx', 'py', 'java', 'c', 'cpp', 'h', 'hpp', 'cs', 'go', 'rs', 'rb', 'php', 'swift', 'kt', 'scala', 'json', 'yaml', 'yml', 'toml', 'ini', 'cfg', 'conf', 'sh', 'bash', 'zsh', 'ps1', 'bat', 'cmd'];
    if (codeExtensions.includes(ext)) {
        return SpotFixSVGLoader.getAsDataURI('iconAttachmentCode');
    }

    // XML/HTML files
    const xmlExtensions = ['xml', 'xls', 'xlsx', 'html', 'htm', 'xhtml', 'svg', 'css', 'scss', 'sass', 'less'];
    if (xmlExtensions.includes(ext)) {
        return SpotFixSVGLoader.getAsDataURI('iconAttachmentXml');
    }

    // Default icon for all other files
    return SpotFixSVGLoader.getAsDataURI('iconAttachmentDefault');
}


    static iconAttachmentDefault() {
        return `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_20762_37355)">
            <path d="M48.65 64.0008H15.1017C15.03 63.9524 14.95 63.9441 14.8667 63.9374C11.5267 63.6608 9.59332 61.6008 8.32332 58.7308C7.94165 57.8674 7.82499 56.9441 7.82499 55.9924C7.83332 40.0308 7.84498 24.0708 7.81998 8.10909C7.81498 4.85243 10.1017 1.5341 13.4083 0.374095C14.1783 0.104095 15.0033 0.0807618 15.8083 0.0790951C22.935 0.0640951 30.0616 0.0707618 37.19 0.0724284C37.3716 0.0724284 37.5666 0.0174285 37.7333 0.144095C37.9983 0.599095 37.9667 1.10243 37.9683 1.59743C37.97 6.72743 37.9683 11.8574 37.9683 16.9874C37.9683 18.0296 38.4994 18.5513 39.5616 18.5524C44.2333 18.5524 48.9067 18.5541 53.5783 18.5508C54.2633 18.5508 54.9483 18.5508 55.625 18.6774C55.9283 18.7824 56.0083 19.0274 56.0283 19.3158C56.05 19.6474 56.0483 19.9808 56.0483 20.3124C56.0483 32.1408 56.0117 43.9691 56.0733 55.7974C56.09 59.0608 53.8983 62.3874 50.8433 63.6091C50.1383 63.8908 49.3766 63.8391 48.6516 64.0008H48.65Z" fill="#FEB01F"/>
            <path d="M37.665 0.154297C38 0.30263 38.1917 0.610963 38.4317 0.860963C44.06 6.72763 49.685 12.5993 55.31 18.4693C55.4233 18.5876 55.5267 18.7193 55.635 18.8443C49.9267 18.8443 44.2183 18.8443 38.5117 18.8443C37.6833 18.8443 37.6817 18.8426 37.6817 18.0276C37.6817 12.381 37.6817 6.7343 37.6817 1.08763C37.6817 0.775963 37.6717 0.464297 37.6683 0.154297H37.665Z" fill="#FEC863"/>
            <path d="M21.6233 4.69483C22.495 4.69483 23.3683 4.71483 24.24 4.6865C24.6817 4.6715 24.8167 4.83316 24.8017 5.2615C24.7733 5.98816 24.8167 6.7165 24.785 7.44316C24.7667 7.86816 24.93 7.97816 25.3267 7.96816C26.1567 7.94483 26.9883 7.95316 27.82 7.96483C28.55 7.97316 28.8233 8.25483 28.8367 8.9915C28.845 9.5115 28.8483 10.0298 28.835 10.5498C28.8167 11.2032 28.5283 11.4948 27.8733 11.5048C27.0017 11.5182 26.1283 11.5215 25.2567 11.5032C24.9 11.4948 24.7833 11.6232 24.79 11.9715C24.8067 12.8432 24.8167 13.7182 24.7867 14.5898C24.7717 15.0282 24.9617 15.1048 25.3417 15.0948C26.1717 15.0732 27.0033 15.0815 27.835 15.0898C28.54 15.0982 28.8217 15.3732 28.8367 16.0632C28.8483 16.5832 28.8467 17.1015 28.8367 17.6215C28.8233 18.3215 28.55 18.6048 27.855 18.6148C27.0033 18.6282 26.1517 18.6332 25.3 18.6115C24.9317 18.6032 24.7783 18.7082 24.79 19.0998C24.8133 19.9715 24.8133 20.8448 24.79 21.7182C24.7783 22.1215 24.9517 22.2048 25.31 22.1965C26.14 22.1782 26.9717 22.1832 27.8033 22.1932C28.5417 22.2015 28.825 22.4815 28.8383 23.2015C28.8483 23.7415 28.845 24.2815 28.8383 24.8215C28.83 25.3982 28.525 25.7165 27.95 25.7198C26.4133 25.7298 24.875 25.7332 23.3383 25.7165C22.765 25.7115 22.4667 25.3798 22.46 24.8048C22.4533 24.1198 22.4333 23.4332 22.4667 22.7482C22.4867 22.3232 22.37 22.1598 21.9183 22.1782C21.11 22.2132 20.2983 22.1948 19.4883 22.1848C18.715 22.1765 18.43 21.9032 18.4083 21.1398C18.3933 20.6415 18.3933 20.1415 18.4083 19.6448C18.4317 18.9148 18.715 18.6298 19.445 18.6182C20.2967 18.6048 21.1483 18.6015 22 18.6198C22.3483 18.6282 22.4733 18.5198 22.465 18.1598C22.4433 17.2882 22.445 16.4148 22.465 15.5415C22.4733 15.1932 22.3667 15.0665 22.0083 15.0748C21.1783 15.0965 20.3467 15.0882 19.515 15.0798C18.7167 15.0715 18.4267 14.7865 18.4067 13.9898C18.3933 13.4915 18.39 12.9915 18.41 12.4948C18.4367 11.8082 18.7267 11.5215 19.4233 11.5082C20.275 11.4915 21.1267 11.4948 21.9783 11.5082C22.3 11.5132 22.475 11.4582 22.465 11.0715C22.44 10.1782 22.44 9.28483 22.465 8.39149C22.475 8.00483 22.2983 7.94816 21.9767 7.95316C21.1667 7.9665 20.3567 7.96483 19.5467 7.95483C18.695 7.94483 18.4217 7.6765 18.405 6.83816C18.395 6.33983 18.4283 5.83983 18.395 5.34316C18.3633 4.86983 18.4967 4.67816 19.01 4.70316C19.88 4.74483 20.755 4.71483 21.6267 4.71483C21.6267 4.70816 21.6267 4.69983 21.6267 4.69316L21.6233 4.69483Z" fill="#FEFEFE"/>
            <path d="M25.6533 31.1115C25.2783 33.1998 26.2667 35.0065 26.8733 36.8848C27.1567 37.7631 27.255 38.6231 26.9383 39.5031C26.305 41.2598 24.395 42.2131 22.5967 41.6731C20.83 41.1431 19.74 39.3115 20.2083 37.5215C20.5017 36.4015 20.9133 35.3115 21.3033 34.2181C21.5167 33.6231 21.6167 33.0281 21.6017 32.3948C21.575 31.3365 21.59 30.2781 21.5967 29.2181C21.6017 28.3898 21.89 28.1081 22.7317 28.0981C23.3133 28.0915 23.8933 28.0931 24.475 28.0981C25.3817 28.1065 25.6433 28.3731 25.6517 29.3048C25.6567 29.9065 25.6517 30.5081 25.6517 31.1115H25.6533Z" fill="#FEFEFE"/>
            <path d="M23.6417 36.4238C24.5383 36.4238 25.1083 36.8649 25.3517 37.7472C25.5667 38.5288 25.3183 39.3005 24.71 39.7422C24.11 40.1772 23.17 40.1822 22.5417 39.7522C21.9267 39.3322 21.6683 38.5572 21.8783 37.7638C22.1161 36.8705 22.7033 36.4238 23.64 36.4238H23.6417Z" fill="#FEB01F"/>
            </g>
            <defs>
            <clipPath id="clip0_20762_37355">
            <rect width="64" height="64" fill="white"/>
            </clipPath>
            </defs>
        </svg>`;
    }

   static iconAttachmentTxt() {
        return `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_20762_37349)">
            <path d="M48.525 63.9998H15.225C13.6117 63.9365 12.1817 63.3732 10.9633 62.3348C9.05666 60.7115 7.87333 58.6782 7.86999 56.1265C7.85166 40.0782 7.85833 24.0298 7.86333 7.98317C7.86333 4.60984 10.5133 1.15984 13.765 0.291503C14.4483 0.109836 15.1617 0.0765031 15.865 0.0765031C22.9517 0.0681698 30.04 0.0698365 37.1267 0.0748365C37.3283 0.0748365 37.5433 0.0115031 37.73 0.151503C37.9667 0.526503 37.9317 0.946503 37.9317 1.35984C37.9333 6.67484 37.9317 11.9898 37.9317 17.3048C37.9317 17.5332 37.9383 17.7615 37.935 17.9898C37.93 18.4115 38.145 18.5898 38.5517 18.5832C38.78 18.5798 39.0083 18.5865 39.2367 18.5865C44.26 18.5865 49.2833 18.5865 54.3067 18.5848C54.745 18.5848 55.1767 18.6048 55.605 18.6998C55.92 18.8398 55.9783 19.1215 56 19.4198C56.0183 19.6682 56.01 19.9182 56.01 20.1682C56.01 32.0748 55.9833 43.9815 56.0283 55.8865C56.04 58.9848 53.9367 62.3615 50.7733 63.6115C50.045 63.8998 49.2683 63.8532 48.5217 64.0015L48.525 63.9998Z" fill="#251D36"/>
            <path d="M37.6667 0.152344C38.08 0.36901 38.335 0.755677 38.645 1.07901C44.22 6.88568 49.7883 12.699 55.3567 18.5123C55.4567 18.6157 55.5417 18.7323 55.635 18.8423C49.8817 18.8423 44.1283 18.8373 38.375 18.8573C37.83 18.859 37.6717 18.7173 37.6733 18.1623C37.6933 12.449 37.6867 6.73568 37.685 1.02401C37.685 0.73401 37.6733 0.442344 37.6667 0.152344Z" fill="#676173"/>
            <path d="M31.9483 43.2074C31.29 44.3091 30.67 45.3107 30.09 46.3341C29.9 46.6674 29.6867 46.7907 29.305 46.7774C28.4783 46.7491 27.6483 46.7691 26.825 46.7691C26.755 46.5241 26.9217 46.3907 27.0117 46.2391C28.015 44.5424 29.0117 42.8424 30.045 41.1657C30.3067 40.7424 30.33 40.4324 30.06 39.9974C29.0883 38.4341 28.1633 36.8424 27.165 35.1707C28.1983 35.1707 29.1417 35.1757 30.085 35.1674C30.3633 35.1657 30.4067 35.3974 30.5067 35.5624C30.9783 36.3341 31.4383 37.1124 31.9467 37.9624C32.4483 37.1141 32.9117 36.3607 33.3433 35.5874C33.5133 35.2841 33.7033 35.1457 34.0683 35.1591C34.9167 35.1891 35.7683 35.1691 36.7167 35.1691C36.51 35.5257 36.34 35.8241 36.165 36.1191C35.3717 37.4574 34.5933 38.8057 33.7717 40.1257C33.5483 40.4841 33.575 40.7274 33.785 41.0707C34.79 42.7174 35.765 44.3824 36.75 46.0407C36.875 46.2507 36.9883 46.4657 37.16 46.7691C36.1483 46.7691 35.225 46.7591 34.3017 46.7741C33.99 46.7791 33.935 46.5374 33.825 46.3557C33.2133 45.3441 32.6133 44.3274 31.9483 43.2074Z" fill="#FEFEFE"/>
            <path d="M21.5767 35.1709C23.0083 35.1709 24.4417 35.1826 25.8733 35.1626C26.2617 35.1576 26.44 35.2343 26.4067 35.6693C26.3683 36.1643 26.365 36.6676 26.4067 37.1626C26.445 37.6276 26.2517 37.7126 25.8383 37.6943C25.1133 37.6643 24.3833 37.7143 23.66 37.6759C23.2033 37.6509 23.0683 37.7676 23.0733 38.2459C23.1 40.8193 23.0867 43.3943 23.0867 45.9693C23.0867 46.5048 22.8089 46.7726 22.2533 46.7726C21.755 46.7726 21.2533 46.7393 20.76 46.7826C20.255 46.8259 20.0933 46.6793 20.0983 46.1476C20.1267 43.5326 20.1017 40.9159 20.1217 38.3009C20.125 37.8409 20.0467 37.6409 19.5267 37.6759C18.7617 37.7259 17.9917 37.6726 17.2233 37.6959C16.8933 37.7059 16.7917 37.6009 16.8067 37.2759C16.8317 36.7576 16.8417 36.2359 16.805 35.7193C16.775 35.2926 16.8933 35.1526 17.3417 35.1626C18.7517 35.1926 20.165 35.1743 21.5767 35.1743V35.1709Z" fill="#FEFEFE"/>
            <path d="M42.3133 35.1708C43.745 35.1708 45.1783 35.1808 46.61 35.1642C46.9483 35.1608 47.0883 35.2392 47.07 35.6058C47.04 36.1642 47.0417 36.7275 47.07 37.2875C47.0867 37.6325 46.9483 37.6992 46.64 37.6925C45.8717 37.6742 45.1033 37.7158 44.3367 37.6758C43.8733 37.6508 43.7483 37.7775 43.7533 38.2508C43.7783 40.8875 43.7533 43.5242 43.7767 46.1608C43.78 46.6392 43.675 46.8242 43.1667 46.7842C42.5483 46.7358 41.92 46.7475 41.3 46.7825C40.8933 46.8042 40.7783 46.6792 40.7817 46.2692C40.8 43.6125 40.7817 40.9542 40.8017 38.2975C40.805 37.8325 40.7183 37.6425 40.2033 37.6758C39.4383 37.7258 38.6683 37.6758 37.9 37.6958C37.5767 37.7042 37.46 37.6092 37.4733 37.2775C37.4967 36.7392 37.5017 36.1975 37.4733 35.6592C37.4517 35.2792 37.5667 35.1592 37.9567 35.1658C39.41 35.1892 40.8617 35.1742 42.315 35.1742L42.3133 35.1708Z" fill="#FEFEFE"/>
            </g>
            <defs>
            <clipPath id="clip0_20762_37349">
            <rect width="64" height="64" fill="white"/>
            </clipPath>
            </defs>
        </svg>`;
    }
    static iconAttachmentDoc() {
        return `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_20762_37361)">
            <path d="M48.65 63.9994H15.1017C15.0467 63.9727 14.9933 63.946 14.9283 63.9394C11.605 63.5627 8.99666 61.3227 8.10166 58.086C7.91166 57.401 7.81999 56.7094 7.81999 55.996C7.82499 40.0344 7.84499 24.0744 7.80666 8.11271C7.79999 5.14105 9.95166 1.59605 13.345 0.391048C14.135 0.111048 14.9783 0.0827149 15.805 0.0810482C22.9317 0.0660482 30.0583 0.0710482 37.1867 0.0743816C37.3683 0.0743816 37.5633 0.0193816 37.73 0.146048C37.995 0.599382 37.97 1.10271 37.97 1.59771C37.9733 6.64105 37.97 11.686 37.97 16.7294C37.97 16.9777 37.9683 17.2277 37.97 17.476C37.9833 18.406 38.1183 18.536 39.0717 18.5477C39.3833 18.551 39.695 18.5477 40.005 18.5477C44.4667 18.5477 48.9283 18.5477 53.39 18.5477C54.1367 18.5477 54.8833 18.5377 55.6217 18.676C55.9317 18.776 56.005 19.0244 56.025 19.3094C56.0483 19.641 56.0467 19.9727 56.0467 20.306C56.0467 32.1644 56.06 44.0227 56.04 55.881C56.0333 59.3594 54.275 61.7927 51.2967 63.4294C50.4717 63.8827 49.5333 63.8294 48.645 64.001L48.65 63.9994Z" fill="#0263D0"/>
            <path d="M37.6667 0.152057C37.8783 0.177057 37.965 0.363724 38.0883 0.492057C43.8883 6.54206 49.6867 12.5954 55.4817 18.6487C55.5383 18.7071 55.5817 18.7804 55.63 18.8454C49.9217 18.8454 44.215 18.8454 38.5067 18.8454C37.6867 18.8454 37.6833 18.8437 37.6833 18.0237C37.6833 12.3571 37.6833 6.68872 37.6833 1.02206C37.6833 0.732057 37.6717 0.440391 37.6667 0.150391V0.152057Z" fill="#4E91DE"/>
            <path d="M15.7633 40.4195C15.7633 38.8611 15.7783 37.3028 15.7533 35.7445C15.7467 35.3028 15.83 35.1078 16.3283 35.1345C17.86 35.2178 19.4067 34.9845 20.9267 35.2911C23.7283 35.8578 25.2567 37.9411 25.05 40.8561C24.8533 43.6311 22.98 45.5095 20.1883 45.6578C18.8617 45.7278 17.53 45.6761 16.2 45.7028C15.8233 45.7111 15.7533 45.5528 15.7567 45.2211C15.7683 43.6211 15.7617 42.0211 15.7617 40.4211L15.7633 40.4195Z" fill="#FEFEFE"/>
            <path d="M31.4733 35.0234C34.63 35.0268 36.925 37.2934 36.9267 40.4101C36.9283 43.5334 34.6433 45.8034 31.4883 45.8101C28.2933 45.8168 25.9633 43.5468 25.96 40.4251C25.9567 37.2984 28.2817 35.0201 31.4733 35.0234Z" fill="#FEFEFE"/>
            <path d="M43.4867 35.0275C44.595 35.0259 45.775 35.3359 46.775 36.1859C47.43 36.7425 47.8417 37.4459 48.0283 38.2842C48.0917 38.5709 48.0567 38.7492 47.7067 38.8059C47.0933 38.9042 46.485 39.0442 45.8767 39.1709C45.6133 39.2259 45.4467 39.2192 45.315 38.8925C44.8683 37.7759 44.0983 37.2692 43.0417 37.3125C41.995 37.3559 41.1217 38.0075 40.76 39.0475C40.4267 40.0042 40.4283 40.9759 40.805 41.9125C41.215 42.9325 42.01 43.4925 43.11 43.5225C44.1183 43.5492 44.8833 43.1092 45.2417 42.1309C45.345 41.8475 45.4767 41.8559 45.7017 41.9075C46.3483 42.0575 46.995 42.2042 47.645 42.3375C47.9767 42.4059 48.0733 42.5175 47.9433 42.8809C47.46 44.2392 46.5067 45.0925 45.1683 45.5292C43.975 45.9192 42.7517 45.9309 41.545 45.6025C39.1767 44.9575 37.7867 42.9675 37.835 40.3442C37.8933 37.1075 40.0717 34.9892 43.4833 35.0259L43.4867 35.0275Z" fill="#FEFEFE"/>
            <path d="M18.42 40.41C18.42 39.5583 18.4317 38.705 18.415 37.8533C18.4083 37.5383 18.4933 37.385 18.8317 37.4266C18.995 37.4466 19.1633 37.4283 19.33 37.4316C21.845 37.4916 23.1817 39.7816 21.9967 42.0166C21.43 43.0866 20.4117 43.36 19.3133 43.4C18.2067 43.4383 18.4433 43.495 18.4233 42.53C18.4083 41.8233 18.42 41.1166 18.42 40.41Z" fill="#0263D0"/>
            <path d="M28.6633 40.4347C28.6567 38.2631 30.3433 36.8581 32.275 37.4281C33.6217 37.8247 34.3833 39.2097 34.2017 40.9264C34.0467 42.3764 33.0067 43.4314 31.64 43.5247C29.9517 43.6397 28.67 42.3081 28.6633 40.4347Z" fill="#0263D0"/>
            </g>
            <defs>
            <clipPath id="clip0_20762_37361">
            <rect width="64" height="64" fill="white"/>
            </clipPath>
            </defs>
        </svg>`;
    }
    static iconAttachmentCode() {
        return `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_20762_37369)">
            <path d="M48.65 64.0004H15.1017C14.0534 63.8204 12.9917 63.7437 12.0417 63.1404C9.42002 61.4754 7.83169 59.177 7.82502 56.0204C7.79669 40.0554 7.83168 24.092 7.79335 8.12702C7.78668 5.26368 9.81169 1.65368 13.3217 0.395351C14.135 0.103685 15.0067 0.0786845 15.8584 0.0770179C22.9667 0.0636845 30.0734 0.0686845 37.1817 0.0720179C37.3634 0.0720179 37.5584 0.0186845 37.7267 0.142018C37.9984 0.615351 37.9784 1.13702 37.9784 1.65368C37.9817 6.53035 37.9784 11.4087 37.9784 16.2854C37.9784 16.472 37.9784 16.6587 37.9784 16.8454C37.9784 18.4904 38.0234 18.5354 39.64 18.5354C44.08 18.5354 48.5217 18.5354 52.9617 18.5354C53.8534 18.5354 54.7467 18.4987 55.63 18.6637C55.9234 18.7387 56.0017 18.9637 56.03 19.2287C56.0667 19.5804 56.06 19.9354 56.06 20.287C56.06 32.1554 56.075 44.0253 56.0517 55.8937C56.045 59.3453 54.2934 61.7737 51.3417 63.4104C50.5067 63.8737 49.5517 63.8237 48.6484 63.9954L48.65 64.0004Z" fill="#7442EC"/>
            <path d="M37.6667 0.152344C37.8717 0.187344 37.9667 0.36401 38.0917 0.495677C43.89 6.54568 49.685 12.599 55.48 18.6523C55.5367 18.7123 55.5817 18.7823 55.6317 18.8473C49.9384 18.8473 44.2434 18.8473 38.55 18.8457C37.685 18.8457 37.6834 18.8423 37.6834 17.9857C37.6767 12.0407 37.6717 6.09734 37.6667 0.152344Z" fill="#9E7BF1"/>
            <path d="M30.57 41.262C30.57 40.7836 30.5666 40.307 30.57 39.8286C30.5766 38.752 31 38.2903 32.08 38.1753C33.3833 38.037 34.2616 36.8436 33.965 35.6153C33.7216 34.612 32.905 33.982 31.88 34.0053C30.865 34.0286 30.1117 34.652 29.8967 35.652C29.8617 35.8136 29.85 35.9803 29.83 36.1436C29.7383 36.942 29.17 37.457 28.4216 37.422C27.6483 37.3853 27.1717 36.852 27.1617 36.012C27.1333 33.4386 29.3117 31.2986 31.9517 31.3086C34.6467 31.317 36.785 33.477 36.7083 36.1703C36.6483 38.237 35.63 39.702 33.735 40.5236C33.3917 40.672 33.2616 40.8353 33.28 41.2003C33.3066 41.7386 33.2966 42.2803 33.2833 42.8186C33.26 43.7603 32.7217 44.3353 31.9017 44.3186C31.13 44.302 30.59 43.697 30.575 42.817C30.565 42.2986 30.5733 41.7786 30.5733 41.2603L30.57 41.262Z" fill="#FEFEFE"/>
            <path d="M47.7867 39.5912C47.8167 39.9512 47.63 40.2662 47.3567 40.5412C45.6683 42.2328 43.9833 43.9262 42.285 45.6095C41.6983 46.1912 40.875 46.1978 40.3367 45.6595C39.7967 45.1212 39.7833 44.3078 40.37 43.7062C41.6167 42.4262 42.8817 41.1628 44.1617 39.9162C44.4783 39.6078 44.4633 39.4378 44.1533 39.1378C42.8733 37.8912 41.6117 36.6245 40.3617 35.3478C39.8583 34.8328 39.805 34.1928 40.1517 33.6362C40.4567 33.1445 41.0267 32.9245 41.6133 33.0578C41.8883 33.1212 42.105 33.2728 42.2983 33.4662C43.9733 35.1428 45.6467 36.8178 47.3217 38.4945C47.6117 38.7845 47.7933 39.1228 47.785 39.5928L47.7867 39.5912Z" fill="#FEFEFE"/>
            <path d="M22.6067 46.0524C22.2083 46.0608 21.8817 45.9074 21.6033 45.6291C19.9017 43.9258 18.1917 42.2274 16.4983 40.5174C15.8917 39.9041 15.9 39.1558 16.5183 38.5324C18.1983 36.8358 19.8867 35.1474 21.5833 33.4674C22.1833 32.8724 22.9667 32.8658 23.5217 33.4141C24.08 33.9658 24.08 34.7424 23.4867 35.3524C22.6767 36.1858 21.8433 36.9974 21.025 37.8241C20.4717 38.3824 19.9317 38.9524 19.385 39.5174C19.835 40.1724 20.4617 40.6574 21.0067 41.2224C21.8433 42.0891 22.7117 42.9241 23.55 43.7874C23.9683 44.2174 24.0533 44.7441 23.7933 45.2824C23.56 45.7624 23.1583 46.0374 22.6067 46.0541V46.0524Z" fill="#FEFEFE"/>
            <path d="M31.95 45.0702C32.6816 45.0819 33.2883 45.7118 33.275 46.4468C33.2616 47.2035 32.6666 47.7818 31.9133 47.7702C31.1733 47.7585 30.565 47.1402 30.5766 46.4085C30.5883 45.6969 31.2433 45.0568 31.95 45.0685V45.0702Z" fill="#FDFDFE"/>
            </g>
            <defs>
            <clipPath id="clip0_20762_37369">
            <rect width="64" height="64" fill="white"/>
            </clipPath>
            </defs>
        </svg>`;
    }
    static iconAttachmentXml() {
        return `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_20762_37376)">
            <path d="M48.0267 63.9991H15.1017C14.0383 63.8407 12.985 63.7007 12.035 63.0974C9.42999 61.444 7.87165 59.1474 7.86499 56.024C7.83332 40.0407 7.83499 24.0574 7.86499 8.07405C7.86999 4.97072 9.42665 2.69239 12.005 1.05239C13.1717 0.310721 14.4617 0.0757205 15.8067 0.0740538C22.935 0.0657205 30.0617 0.0690538 37.19 0.0740538C37.3717 0.0740538 37.565 0.0190538 37.7317 0.149054C37.975 0.544054 37.945 0.985721 37.945 1.41905C37.9467 6.65405 37.945 11.8907 37.945 17.1257C37.945 17.3124 37.9433 17.4991 37.945 17.6874C37.96 18.4841 38.04 18.5724 38.8583 18.5724C43.9267 18.5791 48.995 18.5757 54.0633 18.5724C54.5833 18.5724 55.1017 18.5841 55.6117 18.6907C55.9 18.8124 55.9883 19.0574 56.0067 19.3424C56.0217 19.5707 56.0217 19.7991 56.0217 20.0274C56.0217 32.0224 56.01 44.0174 56.03 56.0124C56.035 59.149 53.8783 62.369 50.85 63.5907C50.1833 63.8607 49.4767 63.8874 48.775 63.9374C48.525 63.9674 48.265 63.8724 48.0233 64.0007L48.0267 63.9991Z" fill="#00723B"/>
            <path d="M48.675 63.8988C48.675 63.9338 48.665 63.9688 48.65 64.0005H48.0267C48.225 63.8555 48.445 63.8455 48.675 63.8988Z" fill="#59A480"/>
            <path d="M37.6667 0.152057C38.0717 0.345391 38.3084 0.723724 38.6034 1.03039C44.1884 6.85539 49.7667 12.6871 55.3467 18.5187C55.4467 18.6221 55.5334 18.7387 55.6267 18.8487C49.8967 18.8487 44.1667 18.8387 38.435 18.8587C37.8317 18.8604 37.67 18.6904 37.6717 18.0921C37.6934 12.4021 37.685 6.71206 37.6834 1.02206C37.6834 0.732057 37.6717 0.440391 37.6667 0.150391V0.152057Z" fill="#4D9C76"/>
            <path d="M41.7167 34.9166C43.1467 34.92 44.2833 35.235 45.2633 36.03C45.69 36.3766 45.9983 36.8133 46.25 37.2983C46.4617 37.7033 46.435 37.955 45.9384 38.1183C45.35 38.3116 44.7767 38.565 44.2183 38.835C43.8883 38.995 43.78 38.9216 43.635 38.595C43.225 37.6683 42.5384 37.295 41.6 37.4133C41.16 37.4683 40.76 37.6216 40.7033 38.12C40.6483 38.6016 41.01 38.8133 41.4067 38.94C42.3517 39.245 43.3333 39.4033 44.2683 39.7716C46.3533 40.5916 46.7 42.7783 46.285 44.2016C46.0733 44.93 45.6167 45.48 44.9967 45.905C43.0684 47.2283 40.31 47.0416 38.59 45.47C38.005 44.935 37.6367 44.2766 37.455 43.5066C37.38 43.1916 37.4367 43.0083 37.79 42.9216C38.3534 42.7833 38.9083 42.6116 39.46 42.4283C39.7883 42.32 39.9383 42.3366 40.06 42.735C40.43 43.9533 41.6484 44.5666 42.7567 44.16C43.1584 44.0116 43.4433 43.7583 43.4717 43.31C43.5 42.8816 43.245 42.6116 42.8917 42.43C41.945 41.9433 40.8733 41.8133 39.9017 41.3866C38.2933 40.6816 37.5283 39.3816 37.7833 37.7183C37.8717 37.1433 38.1283 36.6566 38.53 36.245C39.455 35.295 40.5983 34.8983 41.7167 34.9166Z" fill="#FEFEFE"/>
            <path d="M18 35.0561C18.9367 35.0561 19.865 35.0661 20.7917 35.0511C21.0683 35.0461 21.13 35.2427 21.2333 35.4144C21.705 36.1927 22.1733 36.9727 22.6967 37.8394C23.1817 37.0211 23.65 36.2694 24.075 35.4961C24.2583 35.1644 24.4667 35.0311 24.8533 35.0461C25.6833 35.0777 26.515 35.0561 27.3433 35.0561C27.4367 35.2644 27.2717 35.3744 27.1967 35.5027C26.3317 36.9677 25.4817 38.4427 24.5783 39.8844C24.3033 40.3227 24.3367 40.6344 24.5933 41.0544C25.6 42.6994 26.5733 44.3677 27.555 46.0277C27.6567 46.1994 27.7417 46.3811 27.88 46.6444C26.89 46.6444 25.985 46.6344 25.0817 46.6494C24.78 46.6544 24.7033 46.4427 24.5883 46.2527C23.9733 45.2244 23.3617 44.1944 22.695 43.0744C22.0483 44.1577 21.4317 45.1527 20.8567 46.1727C20.66 46.5211 20.45 46.6761 20.0333 46.6561C19.21 46.6161 18.385 46.6444 17.5433 46.6444C17.5667 46.3094 17.7667 46.1094 17.8983 45.8861C18.8767 44.2227 19.8533 42.5577 20.86 40.9111C21.0733 40.5627 21.0867 40.3227 20.8633 39.9661C19.9717 38.5411 19.1183 37.0927 18.2583 35.6477C18.1567 35.4777 17.9917 35.3311 17.9983 35.0544L18 35.0561Z" fill="#FEFEFE"/>
            <path d="M29.0183 40.8113C29.0183 39.0879 29.0333 37.3629 29.0083 35.6396C29.0017 35.1979 29.0767 35.0013 29.575 35.0446C30.1317 35.0946 30.6983 35.0896 31.255 35.0446C31.795 35.0013 31.9867 35.1346 31.9783 35.7329C31.94 38.3296 31.9783 40.9263 31.9483 43.523C31.9433 44.0346 32.105 44.1446 32.58 44.1346C33.8883 44.1046 35.1967 44.1413 36.505 44.1146C36.93 44.1063 37.045 44.2496 37.0217 44.6496C36.9917 45.1679 37.0033 45.6879 37.0183 46.2063C37.0283 46.5079 36.9617 46.6546 36.6117 46.6513C34.2233 46.6379 31.835 46.6329 29.4467 46.6546C28.99 46.6579 29.0133 46.4146 29.015 46.1079C29.02 44.3429 29.0167 42.5763 29.0167 40.8113H29.0183Z" fill="#FEFEFE"/>
            </g>
            <defs>
            <clipPath id="clip0_20762_37376">
            <rect width="64" height="64" fill="white"/>
            </clipPath>
            </defs>
        </svg>`;
    }
    static iconAttachmentPdf() {
        return `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_20762_37383)">
            <path d="M48.65 64.0004H15.1017C15.0467 63.9738 14.9933 63.9471 14.9283 63.9404C11.6067 63.5638 8.99499 61.3171 8.09999 58.0838C7.89832 57.3554 7.82166 56.6221 7.82166 55.8688C7.82832 39.9921 7.82166 24.1138 7.82999 8.23709C7.82999 5.12708 9.30999 2.83375 11.8383 1.12542C13.03 0.318752 14.3617 0.0804187 15.745 0.078752C22.9333 0.063752 30.1233 0.0720853 37.3117 0.073752C37.4533 0.073752 37.605 0.038752 37.73 0.147085C37.995 0.600419 37.9667 1.10375 37.9667 1.60042C37.97 6.66709 37.9667 11.7321 37.9667 16.7988C37.9667 17.0471 37.9633 17.2971 37.9683 17.5454C37.985 18.4038 38.1217 18.5404 39.0033 18.5504C39.73 18.5588 40.4567 18.5538 41.1833 18.5538C45.2933 18.5538 49.4033 18.5554 53.5133 18.5538C54.22 18.5538 54.925 18.5488 55.6217 18.6804C55.8967 18.7721 55.995 18.9854 56.0183 19.2538C56.0417 19.5238 56.045 19.7938 56.045 20.0621C56.045 32.0854 56.05 44.1088 56.0433 56.1321C56.0417 59.2488 53.7917 62.4871 50.8967 63.6004C50.17 63.8804 49.3917 63.8404 48.6467 64.0037L48.65 64.0004Z" fill="#E4252A"/>
            <path d="M37.6667 0.152344C38.0484 0.342344 38.2784 0.697344 38.56 0.990677C44.1617 6.82734 49.76 12.669 55.3567 18.5123C55.4567 18.6157 55.5434 18.7323 55.635 18.8423C49.9067 18.8423 44.1767 18.8357 38.4484 18.8573C37.8517 18.859 37.6717 18.6923 37.6734 18.089C37.6934 12.4207 37.6867 6.75401 37.685 1.08568C37.685 0.77401 37.6734 0.46401 37.6667 0.152344Z" fill="#EC676A"/>
            <path d="M30.245 36.111C31.325 36.1143 32.4083 36.0693 33.4683 36.3276C36.2833 37.011 37.8766 39.171 37.7716 42.1443C37.655 45.4376 35.565 47.5843 32.225 47.7576C30.795 47.8326 29.3583 47.771 27.9266 47.7876C27.635 47.791 27.53 47.7076 27.5316 47.4043C27.54 43.7676 27.54 40.1326 27.5316 36.496C27.5316 36.1893 27.6533 36.1026 27.94 36.1076C28.7083 36.1193 29.4766 36.111 30.245 36.111Z" fill="#FEFEFE"/>
            <path d="M17.3066 41.9853C17.3066 40.2003 17.32 38.4137 17.2966 36.6287C17.2916 36.212 17.4266 36.0987 17.8283 36.1037C19.24 36.1237 20.6516 36.1037 22.0633 36.117C22.4983 36.122 22.94 36.1437 23.3633 36.2287C25.2766 36.6153 26.4366 38.167 26.2966 40.112C26.1566 42.0587 24.8033 43.417 22.85 43.5437C22.2083 43.5853 21.5616 43.6103 20.9216 43.5687C20.38 43.5337 20.26 43.7403 20.2766 44.2403C20.3116 45.257 20.2733 46.2753 20.295 47.292C20.3033 47.662 20.2133 47.8103 19.8133 47.7903C19.15 47.757 18.485 47.7587 17.8216 47.7903C17.42 47.8087 17.2933 47.692 17.2983 47.277C17.3216 45.512 17.3083 43.747 17.3083 41.9837L17.3066 41.9853Z" fill="#FEFEFE"/>
            <path d="M39.2783 41.955C39.2783 40.1883 39.2916 38.4233 39.2683 36.6567C39.2616 36.2167 39.395 36.0983 39.8266 36.1017C42.215 36.1217 44.605 36.12 46.9933 36.1017C47.4083 36.0983 47.6083 36.1883 47.5616 36.645C47.495 37.2983 47.8366 38.1533 47.4233 38.5583C47.0433 38.9317 46.1983 38.6517 45.56 38.6617C44.605 38.6767 43.6483 38.675 42.6933 38.66C42.385 38.655 42.2666 38.725 42.255 39.0683C42.2033 40.5317 42.19 40.5317 43.6383 40.5317C44.4283 40.5317 45.2183 40.5567 46.0066 40.5217C46.435 40.5033 46.54 40.665 46.5166 41.0566C46.4883 41.5333 46.4816 42.0133 46.5166 42.49C46.5483 42.9167 46.4283 43.0683 45.975 43.0533C44.8966 43.02 43.815 43.0617 42.735 43.0333C42.3383 43.0233 42.25 43.1533 42.255 43.5267C42.2766 44.7733 42.2483 46.02 42.2716 47.2667C42.2783 47.665 42.1783 47.8167 41.7566 47.7933C41.115 47.7583 40.4683 47.7567 39.8266 47.7933C39.3983 47.8167 39.2616 47.705 39.2683 47.2533C39.2966 45.4883 39.28 43.7216 39.28 41.955H39.2783Z" fill="#FEFEFE"/>
            <path d="M31.3567 38.668C34.1484 38.688 35.63 41.0147 34.4734 43.573C33.96 44.7097 32.9567 45.0847 31.815 45.2213C30.9006 45.3302 30.4434 44.9408 30.4434 44.053C30.4434 42.5614 30.4434 41.0697 30.4434 39.5764C30.4434 38.9664 30.7472 38.6636 31.355 38.668H31.3567Z" fill="#E4252A"/>
            <path d="M20.2867 39.8052C20.2867 39.0474 20.6633 38.6686 21.4167 38.6686C21.6867 38.6686 21.9583 38.6569 22.225 38.6836C22.8883 38.7486 23.3067 39.1886 23.325 39.8152C23.3433 40.4486 22.9617 40.9452 22.3017 41.0152C21.7267 41.0769 21.14 41.0369 20.56 41.0502C20.3333 41.0552 20.28 40.9369 20.2833 40.7419C20.2883 40.4302 20.2833 40.1186 20.2833 39.8069L20.2867 39.8052Z" fill="#E4252A"/>
            </g>
            <defs>
            <clipPath id="clip0_20762_37383">
            <rect width="64" height="64" fill="white"/>
            </clipPath>
            </defs>
    </svg>`;
    }

    static iconFinishedTitle() {
        return `<svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13 1L7 7L1 1" stroke="#40484F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
    }

    static iconDragAndDrop() {
        return `<svg width="12" height="20" viewBox="0 0 12 20" fill="#d2dae0" xmlns="http://www.w3.org/2000/svg">
      <circle cx="2" cy="2" r="2"/><circle cx="10" cy="2" r="2"/>
      <circle cx="2" cy="10" r="2"/><circle cx="10" cy="10" r="2"/>
      <circle cx="2" cy="18" r="2"/><circle cx="10" cy="18" r="2"/>
    </svg>`;
    }

    static iconTwoSidesArrows() {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Arrow / Arrow_Left_Right">
<path d="M16 13L19 16M19 16L16 19M19 16H5M8 11L5 8M5 8L8 5M5 8H19" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</g>
</svg>`;
    }

    static iconListMinimalistic() {
        return `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.33398 5.5H19.2507" stroke="#40484F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M7.33398 11H19.2507" stroke="#40484F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M7.33398 16.5H19.2507" stroke="#40484F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M2.75 5.5H2.75833" stroke="#40484F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M2.75 11H2.75833" stroke="#40484F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M2.75 16.5H2.75833" stroke="#40484F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;}

    static iconListMinimalisticDark() {
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.33398 5.5H19.2507" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M7.33398 11H19.2507" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M7.33398 16.5H19.2507" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M2.75 5.5H2.75833" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M2.75 11H2.75833" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M2.75 16.5H2.75833" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;}

    static iconList() {
        return `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.984782 10.5992C0.939313 10.5429 0.956188 10.4759 0.956188 10.414C0.954782 9.49246 0.954313 8.5709 0.955719 7.64887C0.956188 7.30762 1.13244 7.1323 1.47369 7.13184C2.39525 7.1309 3.31681 7.1309 4.23884 7.1323C4.30072 7.1323 4.36775 7.11449 4.424 7.16043C4.44369 7.21668 4.44416 7.2748 4.44416 7.3334C4.44275 8.22027 4.44369 9.10668 4.44369 9.99355C4.44369 10.175 4.41041 10.3428 4.27213 10.4726C4.16994 10.5682 4.04431 10.6151 3.90556 10.6161C2.96619 10.6236 2.02728 10.6179 1.08791 10.6193C1.05228 10.6193 1.019 10.6095 0.98525 10.5996L0.984782 10.5992Z" fill="#BBC7D1"/>
<path d="M0.978435 4.56804C0.937185 4.50382 0.954997 4.4321 0.954997 4.36366C0.953591 3.46554 0.953591 2.56788 0.95406 1.66976C0.95406 1.28913 1.11718 1.1246 1.49359 1.1246C2.41468 1.1246 3.33625 1.12413 4.25734 1.12601C4.32437 1.12601 4.3989 1.1021 4.4575 1.15976C4.42422 2.04148 4.44906 2.92366 4.44343 3.80538C4.43922 4.44851 4.27515 4.61679 3.63437 4.61726C2.85765 4.61726 2.08047 4.61726 1.30375 4.61726C1.19312 4.61726 1.08109 4.62382 0.978435 4.56851V4.56804Z" fill="#BBC7D1"/>
<path d="M0.984335 16.5963C0.937928 16.534 0.957147 16.4613 0.956678 16.3934C0.955272 15.4887 0.955272 14.584 0.955741 13.6793C0.955741 13.3048 1.12496 13.1332 1.5023 13.1323C2.39527 13.1299 3.28824 13.1309 4.18121 13.1323C4.25012 13.1323 4.31949 13.1482 4.3884 13.1567C4.44887 13.2242 4.44324 13.3081 4.44371 13.3892C4.44465 14.2582 4.44746 15.1273 4.44277 15.9963C4.44043 16.4234 4.24637 16.6123 3.81699 16.6132C2.93058 16.6156 2.04371 16.6132 1.1573 16.6146C1.09871 16.6146 1.04058 16.6137 0.984335 16.5954V16.5963Z" fill="#BBC7D1"/>
<path d="M11.7243 1.33344C13.3195 1.33344 14.9146 1.33484 16.5098 1.33203C16.7076 1.33203 16.8674 1.38547 16.9579 1.57156C17.0849 1.83219 16.9171 2.13641 16.6279 2.17297C16.5876 2.17813 16.5463 2.17531 16.5051 2.17531C13.3204 2.17531 10.1362 2.17531 6.95149 2.17531C6.65337 2.17531 6.48227 2.04828 6.45649 1.81297C6.42602 1.52984 6.60462 1.33531 6.90321 1.33484C7.70383 1.33297 8.50446 1.33438 9.30462 1.33438C10.1109 1.33438 10.9176 1.33438 11.7238 1.33438L11.7243 1.33344Z" fill="#BBC7D1"/>
<path d="M11.7252 4.70266C10.1648 4.70266 8.60428 4.70266 7.04382 4.70312C6.95569 4.70312 6.86991 4.69656 6.78413 4.67547C6.54835 4.61734 6.42694 4.44063 6.45788 4.19266C6.48132 4.00469 6.65241 3.86219 6.86616 3.86172C7.67288 3.85984 8.47913 3.86078 9.28585 3.86078C11.6994 3.86078 14.113 3.86125 16.5266 3.85938C16.7015 3.85938 16.8491 3.895 16.9448 4.05672C17.0873 4.29719 16.9705 4.59484 16.7005 4.67125C16.6101 4.69703 16.5177 4.70359 16.4235 4.70312C14.8574 4.70172 13.2908 4.70219 11.7248 4.70219L11.7252 4.70266Z" fill="#BBC7D1"/>
<path d="M11.7001 14.1744C10.0989 14.1744 8.4976 14.1744 6.89635 14.1744C6.60292 14.1744 6.44354 14.0117 6.45573 13.7328C6.46323 13.5589 6.58135 13.4113 6.75432 13.3663C6.84432 13.3428 6.9362 13.3316 7.03089 13.332C10.1692 13.3335 13.3074 13.333 16.4457 13.3335C16.7584 13.3335 16.9154 13.4263 16.9853 13.6503C17.0635 13.9006 16.8896 14.1556 16.6262 14.1735C16.5681 14.1772 16.5095 14.1753 16.4509 14.1753C14.867 14.1753 13.2835 14.1753 11.6996 14.1753L11.7001 14.1744Z" fill="#BBC7D1"/>
<path d="M11.7097 16.6991C10.1085 16.6991 8.5077 16.6991 6.90645 16.6991C6.73677 16.6991 6.59708 16.647 6.5113 16.4914C6.42786 16.34 6.4363 16.1914 6.52302 16.0428C6.59567 15.9177 6.71755 15.883 6.84552 15.8595C6.88536 15.852 6.92708 15.8572 6.96786 15.8572C10.1465 15.8572 13.3255 15.8577 16.5041 15.8558C16.701 15.8558 16.8632 15.9088 16.9565 16.0916C17.0915 16.3574 16.9161 16.6686 16.618 16.6967C16.566 16.7019 16.513 16.6986 16.4605 16.6986C14.8771 16.6986 13.2936 16.6986 11.7097 16.6986V16.6991Z" fill="#BBC7D1"/>
<path d="M11.7304 8.1779C10.1235 8.1779 8.51708 8.1779 6.91021 8.1779C6.64068 8.1779 6.47005 8.03072 6.45599 7.794C6.44146 7.5554 6.60224 7.36556 6.84364 7.33884C6.89005 7.33369 6.93693 7.33697 6.9838 7.33697C10.1446 7.33697 13.3058 7.33697 16.4666 7.33697C16.7685 7.33697 16.9157 7.42744 16.986 7.65337C17.0582 7.88681 16.8815 8.15494 16.6382 8.17603C16.5744 8.18165 16.5097 8.17837 16.4455 8.17837C14.8738 8.17837 13.3021 8.17837 11.7304 8.17837V8.1779Z" fill="#BBC7D1"/>
<path d="M11.7291 9.85391C13.3299 9.85391 14.9311 9.85531 16.5319 9.85156C16.6903 9.85156 16.8178 9.89234 16.9153 10.0184C17.1235 10.287 16.9608 10.6447 16.6074 10.6925C16.5614 10.6986 16.5141 10.6958 16.4672 10.6958C13.3003 10.6958 10.1335 10.6958 6.96705 10.6958C6.66143 10.6958 6.47018 10.5509 6.45612 10.3095C6.44018 10.0466 6.60893 9.85953 6.87424 9.85531C7.16627 9.85109 7.4583 9.85391 7.7508 9.85391C9.0769 9.85391 10.4035 9.85391 11.7296 9.85391H11.7291Z" fill="#BBC7D1"/>
<path d="M0.978516 4.56844C1.13367 4.56562 1.28883 4.56094 1.44445 4.56094C2.20992 4.56 2.97492 4.56094 3.74039 4.56094C4.2218 4.56094 4.3868 4.39828 4.3868 3.92391C4.3868 3.05906 4.38586 2.19469 4.3882 1.32984C4.3882 1.26844 4.34883 1.18125 4.45758 1.16016C4.65539 1.24125 4.73602 1.39734 4.73602 1.60172C4.73648 2.54203 4.73789 3.48187 4.73555 4.42219C4.73461 4.70906 4.55742 4.90172 4.26867 4.90359C3.31711 4.91016 2.36508 4.90922 1.41305 4.90359C1.18383 4.90219 1.04789 4.78359 0.978516 4.56844Z" fill="#707A83"/>
<path d="M0.984375 10.5974C1.04156 10.5355 1.11609 10.5627 1.18266 10.5623C2.06906 10.5604 2.955 10.5613 3.84141 10.5609C4.20984 10.5609 4.38656 10.3841 4.38656 10.0152C4.38656 9.12883 4.38609 8.24289 4.38797 7.35648C4.38797 7.28992 4.36078 7.21492 4.42313 7.1582C4.63453 7.21492 4.73203 7.37008 4.73297 7.57164C4.73906 8.53539 4.73859 9.49914 4.73391 10.4629C4.7325 10.7207 4.54594 10.9068 4.28906 10.9082C3.32531 10.9129 2.36156 10.9134 1.39781 10.9073C1.19625 10.9059 1.04156 10.8079 0.984375 10.5974Z" fill="#707A83"/>
<path d="M0.983359 16.5955C1.03961 16.5317 1.11461 16.5589 1.18117 16.5589C2.0807 16.557 2.98023 16.558 3.87977 16.5575C4.20742 16.5575 4.38602 16.3798 4.38648 16.048C4.38789 15.0842 4.38742 14.1205 4.38742 13.1562C4.60211 13.2073 4.73336 13.3531 4.7343 13.5744C4.73805 14.5386 4.73852 15.5033 4.7343 16.4675C4.73336 16.7253 4.54352 16.9067 4.28664 16.9072C3.32242 16.9095 2.35773 16.9091 1.39305 16.9072C1.18445 16.9072 1.05648 16.8045 0.982422 16.5955H0.983359Z" fill="#707A83"/>
</svg>
`;}

    static iconGuestAvatar() {
        return `<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="14.5833" cy="14.5833" r="14" fill="#EBF0F4" stroke="#707A83" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3.5 3.5"/>
<path d="M22.6983 14.6744C22.0785 14.6054 21.519 14.5431 20.9595 14.4804C20.1598 14.391 19.3583 14.3229 18.5557 14.2656C16.9953 14.1542 15.4329 14.111 13.8691 14.129C12.6091 14.1436 11.3505 14.2019 10.0935 14.2996C8.90443 14.3924 7.71881 14.513 6.5361 14.6651C6.17929 14.7108 5.87742 14.4911 5.83756 14.162C5.79624 13.8217 6.04027 13.5481 6.41263 13.5072C6.80978 13.4635 7.20596 13.4076 7.60311 13.3663C7.70228 13.3561 7.71346 13.2992 7.73242 13.2253C7.9954 12.2132 8.26082 11.2021 8.52527 10.1905C8.64631 9.72869 8.76443 9.26591 8.88839 8.80508C9.23353 7.52223 10.5319 6.79452 11.8094 7.17418C12.6723 7.43036 13.5317 7.69918 14.3907 7.968C14.5122 8.00591 14.6187 8.00494 14.7397 7.96702C15.5753 7.70404 16.4129 7.4464 17.25 7.18925C18.5863 6.77897 19.8867 7.49112 20.2483 8.843C20.6372 10.297 21.0144 11.7533 21.3902 13.2107C21.4203 13.3274 21.467 13.3619 21.5808 13.3736C21.9662 13.4124 22.3508 13.462 22.7348 13.5131C23.0512 13.5549 23.2763 13.8281 23.2535 14.1314C23.2296 14.4479 22.9618 14.6826 22.6978 14.6744H22.6983Z" fill="#707A83"/>
<path d="M10.003 15.6418C11.3763 15.6447 12.5901 16.5372 12.9824 17.8531C13.0281 18.0072 13.0767 18.047 13.2342 18.0198C14.1496 17.8608 15.0673 17.8613 15.9836 18.0115C16.1047 18.0315 16.1071 17.9668 16.1314 17.8895C16.479 16.7997 17.1955 16.0744 18.2975 15.7599C19.996 15.2757 21.7635 16.3393 22.1582 18.067C22.5491 19.7781 21.4325 21.4853 19.7097 21.811C18.0093 22.1323 16.3915 21.0356 16.0629 19.3352C16.0444 19.2385 16.0211 19.1928 15.9146 19.1748C15.0085 19.0193 14.1058 19.0338 13.2031 19.1991C13.1127 19.2156 13.083 19.2584 13.0631 19.3503C12.7549 20.7868 11.6446 21.7531 10.1809 21.8674C8.60059 21.9904 7.08733 20.7299 6.92254 19.1534C6.74025 17.4093 7.83837 15.965 9.56893 15.6768C9.71184 15.6529 9.85865 15.6524 10.0035 15.6413L10.003 15.6418Z" fill="#707A83"/>
</svg>`;}

    static iconGuestAvatarDark() {
        return `<svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="14.5833" cy="14.5833" r="14" fill="#d6dde3" stroke="#707A83" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3.5 3.5"/>
<path d="M22.6983 14.6744C22.0785 14.6054 21.519 14.5431 20.9595 14.4804C20.1598 14.391 19.3583 14.3229 18.5557 14.2656C16.9953 14.1542 15.4329 14.111 13.8691 14.129C12.6091 14.1436 11.3505 14.2019 10.0935 14.2996C8.90443 14.3924 7.71881 14.513 6.5361 14.6651C6.17929 14.7108 5.87742 14.4911 5.83756 14.162C5.79624 13.8217 6.04027 13.5481 6.41263 13.5072C6.80978 13.4635 7.20596 13.4076 7.60311 13.3663C7.70228 13.3561 7.71346 13.2992 7.73242 13.2253C7.9954 12.2132 8.26082 11.2021 8.52527 10.1905C8.64631 9.72869 8.76443 9.26591 8.88839 8.80508C9.23353 7.52223 10.5319 6.79452 11.8094 7.17418C12.6723 7.43036 13.5317 7.69918 14.3907 7.968C14.5122 8.00591 14.6187 8.00494 14.7397 7.96702C15.5753 7.70404 16.4129 7.4464 17.25 7.18925C18.5863 6.77897 19.8867 7.49112 20.2483 8.843C20.6372 10.297 21.0144 11.7533 21.3902 13.2107C21.4203 13.3274 21.467 13.3619 21.5808 13.3736C21.9662 13.4124 22.3508 13.462 22.7348 13.5131C23.0512 13.5549 23.2763 13.8281 23.2535 14.1314C23.2296 14.4479 22.9618 14.6826 22.6978 14.6744H22.6983Z" fill="#707A83"/>
<path d="M10.003 15.6418C11.3763 15.6447 12.5901 16.5372 12.9824 17.8531C13.0281 18.0072 13.0767 18.047 13.2342 18.0198C14.1496 17.8608 15.0673 17.8613 15.9836 18.0115C16.1047 18.0315 16.1071 17.9668 16.1314 17.8895C16.479 16.7997 17.1955 16.0744 18.2975 15.7599C19.996 15.2757 21.7635 16.3393 22.1582 18.067C22.5491 19.7781 21.4325 21.4853 19.7097 21.811C18.0093 22.1323 16.3915 21.0356 16.0629 19.3352C16.0444 19.2385 16.0211 19.1928 15.9146 19.1748C15.0085 19.0193 14.1058 19.0338 13.2031 19.1991C13.1127 19.2156 13.083 19.2584 13.0631 19.3503C12.7549 20.7868 11.6446 21.7531 10.1809 21.8674C8.60059 21.9904 7.08733 20.7299 6.92254 19.1534C6.74025 17.4093 7.83837 15.965 9.56893 15.6768C9.71184 15.6529 9.85865 15.6524 10.0035 15.6413L10.003 15.6418Z" fill="#707A83"/>
</svg>`;}
}


class SpotFixSourcesLoader {

    constructor() {
        this.loadAll();
    }

    getCSSCode() {
        // global gulp wrapper var
        if(spotFixCSS) {
            return spotFixCSS;
        }
    }

    loadAll() {
        // Fonts are embedded into spotFixCSS (styles/spotfix-fonts.css), nothing is loaded from Google Fonts.
        this.loadCSS();
    };

    loadCSS() {
        const style = document.createElement('style');
        style.setAttribute('id', 'spotfix_css');
        style.textContent = this.getCSSCode();
        document.head.appendChild(style);
    }
}

document.dispatchEvent(new CustomEvent('spotFixLoaded', {
    detail: {
        timestamp: new Date().toISOString(),
        message: 'All scripts loaded successfully'
    }
}));

/**
 * SpotFix Description Editor Iframe
 * Creates iframe for TinyMCE editor for task description
 * Target: #doboard_task_widget-description
 */
class DescriptionEditorIframe {
    static instance = null;

    constructor() {
        if (DescriptionEditorIframe.instance) {
            return DescriptionEditorIframe.instance;
        }
        DescriptionEditorIframe.instance = this;

        this.iframe = null;
        this.wrapper = null;
        this.targetId = 'doboard_task_widget-description';
        this.editorReady = false;
        this.handlers = {};
        this.onChange = null;
        this.onInput = null;

        // Bind message handler
        this.bindMessageHandler();
    }

    bindMessageHandler() {
        window.addEventListener('message', (event) => {
            this.handleIframeMessage(event);
        });
    }

    handleIframeMessage(event) {
        const data = event.data;
        if (!data || !data.type || data.source !== 'spotfix-description-editor-iframe') return;
        if (!this.iframe || event.source !== this.iframe.contentWindow) return;

        switch (data.type) {
            case 'spotfix:tinymce-ready':
                this.editorReady = true;
                if (this.onReady) {
                    this.onReady(this);
                }
                break;
            case 'spotfix:tinymce-change':
                const targetElement = document.getElementById(this.targetId);
                if (targetElement) {
                    targetElement.value = data.content;
                    targetElement.dispatchEvent(new Event('change', { bubbles: true }));
                }
                if (this.onChange) {
                    this.onChange(data.content);
                }
                break;
            case 'spotfix:tinymce-input':
                if (this.onInput) {
                    this.onInput(data.content);
                }
                break;
            case 'spotfix:tinymce-action':
                this.handleEditorAction(data);
                break;
            case 'spotfix:tinymce-error':
                console.error('Description Editor TinyMCE error:', data.error);
                break;
        }
    }

    handleEditorAction(data) {
        switch (data.action) {
            case 'attachment':
                if (this.handlers && this.handlers.onAttachmentClick) {
                    this.handlers.onAttachmentClick(data.eventData);
                }
                break;
            case 'screenshot':
                if (this.handlers && this.handlers.onScreenshotClick) {
                    this.handlers.onScreenshotClick(data.eventData);
                }
                break;
        }
    }

    async create(options) {
        options = options || {};
        const targetElement = document.getElementById(this.targetId);
        if (!targetElement) {
            throw new Error('Target element with id "' + this.targetId + '" not found');
        }

        this.handlers = options.handlers || {};
        this.onChange = options.onChange;
        this.onInput = options.onInput;
        this.onReady = options.onReady;

        const existingWrapper = document.querySelector('.spotfix-description-wrapper');
        if (existingWrapper && existingWrapper.parentElement) {
            existingWrapper.remove();
        }

        this.iframe = document.createElement('iframe');
        this.iframe.id = 'spotfix-description-editor-iframe';
        this.iframe.className = 'spotfix-tinymce-iframe';
        this.iframe.style.cssText =
            'width: 100%; min-height: 188px; height: 100%; border: 1px solid #BBC7D1; border-radius: 4px; background: transparent;';

        const parent = targetElement.parentElement;

        this.wrapper = document.createElement('div');
        this.wrapper.className = 'spotfix-tinymce-wrapper spotfix-description-wrapper';
        this.wrapper.style.cssText = 'position: absolute; width: 100%; height: 100%;';

        targetElement.style.display = 'none';

        parent.insertBefore(this.wrapper, targetElement);
        this.wrapper.appendChild(this.iframe);

        await this.initializeContent(options.savedContent || '');

        return this.iframe;
    }

    initializeContent(savedContent) {
        const self = this;
        return new Promise(function(resolve, reject) {
            const escapedContent = self.escapeHtml(savedContent);
            const escapedJsContent = self.escapeJs(savedContent);

            // Build HTML content
            // Use srcdoc attribute instead of document.write()
            self.iframe.srcdoc = self.buildIframeHtml(escapedContent, escapedJsContent);

            const timeout = setTimeout(function() {
                reject(new Error('TinyMCE initialization timeout'));
            }, 10000);

            const messageHandler = function (event) {
                if (event.data && event.data.type === 'spotfix:tinymce-ready' &&
                    event.data.source === 'spotfix-description-editor-iframe' &&
                    self.iframe && event.source === self.iframe.contentWindow) {
                    clearTimeout(timeout);
                    window.removeEventListener('message', messageHandler);
                    resolve(self.iframe);
                }
            };
            window.addEventListener('message', messageHandler);
        });
    }

    buildIframeHtml(content, jsContent) {
        const paperclipIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.4648 0.522461C15.6367 0.522493 16.7612 0.987773 17.5898 1.81641C18.4185 2.64507 18.8838 3.76952 18.8838 4.94141C18.8837 6.11309 18.4183 7.23685 17.5898 8.06543L9.15625 16.4902C8.6717 16.9747 8.01428 17.247 7.3291 17.2471C6.64372 17.2471 5.98563 16.9749 5.50098 16.4902C5.01634 16.0056 4.74414 15.3475 4.74414 14.6621C4.74422 13.9769 5.01652 13.3195 5.50098 12.835L13.2842 5.06152C13.5771 4.76897 14.052 4.7688 14.3447 5.06152C14.6374 5.35457 14.6377 5.83034 14.3447 6.12305L6.5625 13.8955C6.35922 14.0988 6.24422 14.3746 6.24414 14.6621C6.24414 14.9497 6.35916 15.2254 6.5625 15.4287C6.76585 15.632 7.04154 15.7471 7.3291 15.7471C7.61656 15.747 7.89243 15.632 8.0957 15.4287L16.5293 7.00488L16.7227 6.79102C17.1482 6.27169 17.3837 5.61868 17.3838 4.94141C17.3838 4.16735 17.0766 3.42431 16.5293 2.87695C15.982 2.32963 15.2389 2.02249 14.4648 2.02246C13.691 2.02253 12.9486 2.32984 12.4014 2.87695L3.97754 11.3018C3.08624 12.1931 2.58504 13.4016 2.58496 14.6621C2.58496 15.9227 3.08617 17.1321 3.97754 18.0234C4.86885 18.9146 6.0775 19.415 7.33789 19.415C8.59844 19.415 9.80788 18.9148 10.6992 18.0234L19.123 9.59961C19.4159 9.30678 19.8907 9.30674 20.1836 9.59961C20.4763 9.8925 20.4764 10.3673 20.1836 10.6602L11.7598 19.084C10.5871 20.2566 8.99626 20.915 7.33789 20.915C5.67955 20.915 4.08866 20.2566 2.91602 19.084C1.74348 17.9113 1.08496 16.3204 1.08496 14.6621C1.08504 13.004 1.74366 11.4138 2.91602 10.2412L11.3408 1.81641C12.1694 0.987987 13.2932 0.52253 14.4648 0.522461Z" fill="#707A83"/></svg>';
        const orderedListIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.20117 15.0879C3.36239 15.0879 3.50533 15.1152 3.62891 15.1699C3.75311 15.2246 3.84938 15.3007 3.91895 15.3965C3.98914 15.4915 4.02406 15.6 4.02344 15.7227C4.02486 15.8447 3.98351 15.9453 3.89844 16.0234C3.81392 16.1016 3.70614 16.1479 3.57617 16.1621V16.1787C3.75221 16.1979 3.88486 16.2521 3.97363 16.3408C4.06241 16.4289 4.10591 16.5403 4.10449 16.6738C4.10511 16.8015 4.06658 16.9151 3.98926 17.0137C3.91259 17.1121 3.80577 17.1891 3.66895 17.2451C3.53262 17.3012 3.37547 17.3301 3.19727 17.3301C3.02548 17.3301 2.87273 17.3001 2.73926 17.2412C2.60645 17.1816 2.50178 17.0995 2.42578 16.9951C2.34979 16.8907 2.31126 16.7704 2.31055 16.6348H2.90723C2.90794 16.6766 2.92051 16.7147 2.94531 16.748C2.9708 16.7806 3.00596 16.8058 3.0498 16.8242C3.09379 16.8427 3.14444 16.8525 3.20117 16.8525C3.25586 16.8525 3.30478 16.8424 3.34668 16.8232C3.38835 16.8034 3.42099 16.7759 3.44434 16.7412C3.46765 16.7065 3.47922 16.6667 3.47852 16.6221C3.47919 16.5781 3.46516 16.5389 3.4375 16.5049C3.41056 16.471 3.373 16.4439 3.32422 16.4248C3.27521 16.4056 3.21822 16.3965 3.1543 16.3965H2.93262V15.9873H3.1543C3.213 15.9873 3.26495 15.978 3.30957 15.959C3.35485 15.9399 3.3902 15.9128 3.41504 15.8789C3.44055 15.8449 3.45378 15.8056 3.45312 15.7617C3.45384 15.7191 3.44318 15.6811 3.42188 15.6484C3.40057 15.6158 3.37036 15.5907 3.33203 15.5723C3.29442 15.5538 3.25083 15.5439 3.20117 15.5439C3.14728 15.544 3.0992 15.5541 3.05664 15.5732C3.01479 15.5924 2.98117 15.6183 2.95703 15.6523C2.93296 15.6863 2.92071 15.7257 2.91992 15.7695H2.35352C2.3543 15.6362 2.39053 15.5182 2.46289 15.416C2.53604 15.3138 2.63657 15.234 2.76367 15.1758C2.89074 15.1176 3.03649 15.0879 3.20117 15.0879Z" fill="#707A83"/><path d="M19.25 15.75C19.6641 15.7502 20 16.0859 20 16.5C20 16.9141 19.6641 17.2498 19.25 17.25H7.33301C6.91896 17.2498 6.58301 16.9141 6.58301 16.5C6.58301 16.0859 6.91896 15.7502 7.33301 15.75H19.25Z" fill="#707A83"/><path d="M3.13965 9.58789C3.31434 9.5879 3.46593 9.61577 3.59375 9.67188C3.72211 9.72721 3.82106 9.80558 3.89062 9.90625C3.96094 10.0071 3.99609 10.1261 3.99609 10.2617C3.99606 10.3454 3.97904 10.4288 3.94434 10.5117C3.90959 10.594 3.84681 10.6852 3.75684 10.7852C3.66666 10.8853 3.53819 11.0051 3.37207 11.1436L3.16699 11.3145V11.3271H4.01953V11.7998H2.34473V11.374L3.15918 10.7002C3.21301 10.6556 3.2586 10.6132 3.29688 10.5742C3.33592 10.5345 3.36613 10.494 3.38672 10.4521C3.40803 10.4102 3.41895 10.3636 3.41895 10.3125C3.41893 10.2566 3.40684 10.2086 3.38281 10.1689C3.35938 10.1292 3.32608 10.0985 3.28418 10.0771C3.24235 10.0552 3.19421 10.044 3.13965 10.0439C3.0851 10.0439 3.03694 10.0552 2.99512 10.0771C2.95394 10.0992 2.92116 10.1312 2.89844 10.1738C2.87571 10.2164 2.86426 10.269 2.86426 10.3301H2.30176C2.30176 10.1768 2.33651 10.0443 2.40527 9.93359C2.47413 9.82286 2.57165 9.73739 2.69727 9.67773C2.82298 9.61808 2.97061 9.58789 3.13965 9.58789Z" fill="#707A83"/><path d="M19.25 10.25C19.6641 10.2502 20 10.5859 20 11C20 11.4141 19.6641 11.7498 19.25 11.75H7.33301C6.91896 11.7498 6.58301 11.4141 6.58301 11C6.58301 10.5859 6.91896 10.2502 7.33301 10.25H19.25Z" fill="#707A83"/><path d="M3.41406 6.2998H2.82227V4.66309H2.80957L2.33203 4.94922V4.44629L2.86914 4.11816H3.41406V6.2998Z" fill="#707A83"/><path d="M19.25 4.75C19.6641 4.75018 20 5.0859 20 5.5C20 5.9141 19.6641 6.24982 19.25 6.25H7.33301C6.91896 6.2498 6.58301 5.91409 6.58301 5.5C6.58301 5.08591 6.91896 4.7502 7.33301 4.75H19.25Z" fill="#707A83"/></svg>';
        const unorderedListIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.75879 15.75C3.17279 15.7502 3.50879 16.0859 3.50879 16.5C3.50879 16.9141 3.17279 17.2498 2.75879 17.25H2.75C2.33579 17.25 2 16.9142 2 16.5C2 16.0858 2.33579 15.75 2.75 15.75H2.75879Z" fill="#707A83"/><path d="M19.25 15.75C19.6641 15.7502 20 16.0859 20 16.5C20 16.9141 19.6641 17.2498 19.25 17.25H7.33301C6.91896 17.2498 6.58301 16.9141 6.58301 16.5C6.58301 16.0859 6.91896 15.7502 7.33301 15.75H19.25Z" fill="#707A83"/><path d="M2.75879 10.25C3.17279 10.2502 3.50879 10.5859 3.50879 11C3.50879 11.4141 3.17279 11.7498 2.75879 11.75H2.75C2.33579 11.75 2 11.4142 2 11C2 10.5858 2.33579 10.25 2.75 10.25H2.75879Z" fill="#707A83"/><path d="M19.25 10.25C19.6641 10.2502 20 10.5859 20 11C20 11.4141 19.6641 11.7498 19.25 11.75H7.33301C6.91896 11.7498 6.58301 11.4141 6.58301 11C6.58301 10.5859 6.91896 10.2502 7.33301 10.25H19.25Z" fill="#707A83"/><path d="M2.75879 4.75C3.17279 4.75025 3.50879 5.08594 3.50879 5.5C3.50879 5.91406 3.17279 6.24975 2.75879 6.25H2.75C2.33579 6.25 2 5.91421 2 5.5C2 5.08579 2.33579 4.75 2.75 4.75H2.75879Z" fill="#707A83"/><path d="M19.25 4.75C19.6641 4.75018 20 5.0859 20 5.5C20 5.9141 19.6641 6.24982 19.25 6.25H7.33301C6.91896 6.2498 6.58301 5.91409 6.58301 5.5C6.58301 5.08591 6.91896 4.7502 7.33301 4.75H19.25Z" fill="#707A83"/></svg>';
        const screenshotIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M14.667 13C15.352 13.0001 16.0088 13.2724 16.4932 13.7568C16.9776 14.2412 17.2499 14.898 17.25 15.583C17.25 16.2682 16.9776 16.9257 16.4932 17.4102C16.0088 17.8944 15.3519 18.1669 14.667 18.167C13.9818 18.167 13.3243 17.8946 12.8398 17.4102C12.3554 16.9257 12.083 16.2682 12.083 15.583C12.0831 14.8981 12.3556 14.2412 12.8398 13.7568C13.3243 13.2724 13.9818 13 14.667 13ZM14.667 14.5C14.3797 14.5 14.1036 14.6142 13.9004 14.8174C13.6974 15.0205 13.5831 15.2959 13.583 15.583C13.583 15.8703 13.6972 16.1464 13.9004 16.3496C14.1036 16.5528 14.3797 16.667 14.667 16.667C14.9541 16.6669 15.2295 16.5526 15.4326 16.3496C15.6358 16.1464 15.75 15.8703 15.75 15.583C15.7499 15.2958 15.6357 15.0205 15.4326 14.8174C15.2295 14.6143 14.9542 14.5001 14.667 14.5Z" fill="#707A83"/><path fill-rule="evenodd" clip-rule="evenodd" d="M16.4551 9.34277C16.562 9.35633 16.6673 9.38342 16.7676 9.42285L16.915 9.49219L17.0518 9.57812C17.1393 9.6412 17.2188 9.71518 17.2881 9.79785L17.3848 9.92871L18.6504 11.8945H19.6172C19.745 11.8946 19.8722 11.9132 19.9941 11.9502L20.1143 11.9932L20.2295 12.0479C20.3045 12.088 20.3756 12.1355 20.4414 12.1895L20.5361 12.2754L20.6221 12.3691C20.676 12.4349 20.7236 12.506 20.7637 12.5811L20.8184 12.6963L20.8613 12.8174C20.8982 12.9393 20.917 13.0665 20.917 13.1943V19.6162C20.917 19.7869 20.8837 19.9566 20.8184 20.1143C20.7531 20.2717 20.6566 20.4146 20.5361 20.5352C20.4155 20.6558 20.2719 20.7521 20.1143 20.8174C19.9568 20.8826 19.7876 20.9159 19.6172 20.916H9.7168C9.54633 20.916 9.37725 20.8826 9.21973 20.8174C9.06208 20.7521 8.91853 20.6558 8.79785 20.5352C8.67731 20.4146 8.58092 20.2718 8.51562 20.1143C8.45029 19.9565 8.41699 19.7869 8.41699 19.6162V13.1943C8.41699 12.8496 8.55416 12.5192 8.79785 12.2754L8.89355 12.1885C9.12475 11.9993 9.41542 11.8946 9.7168 11.8945H10.6836L11.9492 9.92871L12.0459 9.79785C12.1498 9.67401 12.2763 9.57012 12.4189 9.49219C12.6096 9.38824 12.8239 9.33318 13.041 9.33301H16.293L16.4551 9.34277ZM11.8848 12.7988C11.7672 12.9812 11.6054 13.1313 11.415 13.2354C11.2245 13.3393 11.0101 13.3943 10.793 13.3945H9.91699V19.416H19.417V13.3945H18.541C18.3239 13.3944 18.1096 13.3393 17.9189 13.2354C17.7285 13.1314 17.5668 12.9812 17.4492 12.7988L16.1836 10.833H13.1504L11.8848 12.7988Z" fill="#707A83"/><path d="M2.75 15.75C3.16421 15.75 3.5 16.0858 3.5 16.5V18.5H5.04199C5.45606 18.5002 5.79199 18.8359 5.79199 19.25C5.79199 19.6641 5.45606 19.9998 5.04199 20H2.75C2.33579 20 2 19.6642 2 19.25V16.5C2 16.0858 2.33579 15.75 2.75 15.75Z" fill="#707A83"/><path d="M2.75 7.95801C3.1641 7.95801 3.49982 8.29394 3.5 8.70801V13.292C3.49982 13.7061 3.16411 14.042 2.75 14.042C2.33589 14.042 2.00018 13.7061 2 13.292V8.70801C2.00018 8.29394 2.3359 7.95801 2.75 7.95801Z" fill="#707A83"/><path d="M19.25 7.04199C19.6642 7.04199 20 7.37778 20 7.79199V9.16699C19.9998 9.58106 19.6641 9.91699 19.25 9.91699C18.8359 9.91699 18.5002 9.58106 18.5 9.16699V7.79199C18.5 7.37778 18.8358 7.04199 19.25 7.04199Z" fill="#707A83"/><path d="M5.5 2C5.91421 2 6.25 2.33579 6.25 2.75C6.25 3.16421 5.91421 3.5 5.5 3.5H3.5V5.5C3.5 5.91421 3.16421 6.25 2.75 6.25C2.33579 6.25 2 5.91421 2 5.5V2.75C2 2.33579 2.33579 2 2.75 2H5.5Z" fill="#707A83"/><path d="M19.25 2C19.6642 2 20 2.33579 20 2.75V5.04199C19.9998 5.45606 19.6641 5.79199 19.25 5.79199C18.8359 5.79199 18.5002 5.45606 18.5 5.04199V3.5H16.5C16.0858 3.5 15.75 3.16421 15.75 2.75C15.75 2.33579 16.0858 2 16.5 2H19.25Z" fill="#707A83"/><path d="M13.292 2C13.7061 2.00018 14.042 2.33589 14.042 2.75C14.042 3.16411 13.7061 3.49982 13.292 3.5H8.70801C8.29394 3.49982 7.95801 3.1641 7.95801 2.75C7.95801 2.3359 8.29394 2.00018 8.70801 2H13.292Z" fill="#707A83"/></svg>';
        const boldIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.833 2.91699C14.0044 2.91699 15.1278 3.38265 15.9561 4.21094C16.7843 5.03922 17.25 6.16261 17.25 7.33398C17.2499 8.50524 16.7843 9.62882 15.9561 10.457C15.8706 10.5424 15.7809 10.6226 15.6895 10.7002C16.1237 10.9126 16.5248 11.1957 16.873 11.5439C17.7012 12.3722 18.167 13.4957 18.167 14.667C18.1669 15.8382 17.7013 16.9618 16.873 17.79C16.0448 18.6182 14.9213 19.083 13.75 19.083H5.5C5.08579 19.083 4.75 18.7472 4.75 18.333V3.66699C4.75 3.25278 5.08579 2.91699 5.5 2.91699H12.833ZM6.25 17.583H13.75C14.5235 17.583 15.2655 17.2764 15.8125 16.7295C16.3594 16.1826 16.6669 15.4404 16.667 14.667C16.667 13.8935 16.3594 13.1515 15.8125 12.6045C15.2655 12.0575 14.5235 11.75 13.75 11.75H6.25V17.583ZM6.25 10.25H12.833C13.6064 10.25 14.3486 9.94326 14.8955 9.39648C15.4424 8.84958 15.7499 8.10741 15.75 7.33398C15.75 6.56044 15.4425 5.81847 14.8955 5.27148C14.3485 4.7245 13.6066 4.41699 12.833 4.41699H6.25V10.25Z" fill="#707A83"/></svg>';
        const italicIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.417 2.91699C17.831 2.91719 18.167 3.2529 18.167 3.66699C18.167 4.08108 17.831 4.41679 17.417 4.41699H14.2695L9.33203 17.583H12.833C13.2472 17.583 13.583 17.9188 13.583 18.333C13.583 18.7472 13.2472 19.083 12.833 19.083H4.58301C4.16896 19.0828 3.83301 18.7471 3.83301 18.333C3.83301 17.9189 4.16896 17.5832 4.58301 17.583H7.73047L12.668 4.41699H9.16699C8.75278 4.41699 8.41699 4.08121 8.41699 3.66699C8.41699 3.25278 8.75278 2.91699 9.16699 2.91699H17.417Z" fill="#707A83"/></svg>';
        const strikeThroughIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.875 10.25C18.2892 10.25 18.625 10.5858 18.625 11C18.625 11.4142 18.2892 11.75 17.875 11.75H15.3926C16.1188 12.5542 16.5625 13.6179 16.5625 14.7812C16.5625 17.2751 14.5251 19.3124 12.0312 19.3125H9.96875C7.61343 19.3124 5.66563 17.4955 5.45605 15.1934C5.41856 14.781 5.72253 14.4157 6.13477 14.3779C6.54713 14.3404 6.91247 14.6443 6.9502 15.0566C7.09006 16.5946 8.39732 17.8124 9.96875 17.8125H12.0312C13.6966 17.8124 15.0625 16.4467 15.0625 14.7812C15.0625 13.1158 13.6966 11.7501 12.0312 11.75H4.125C3.71079 11.75 3.375 11.4142 3.375 11C3.375 10.5858 3.71079 10.25 4.125 10.25H17.875Z" fill="#707A83"/><path d="M12.0312 2.6875C14.3869 2.6875 16.3337 4.50478 16.5439 6.80664C16.5816 7.21903 16.2776 7.58424 15.8652 7.62207C15.4528 7.65973 15.0875 7.35577 15.0498 6.94336C14.9093 5.40491 13.6025 4.1875 12.0312 4.1875H9.96875C8.30328 4.1875 6.9375 5.55328 6.9375 7.21875C6.9375 7.71424 7.05778 8.18093 7.27051 8.59375C7.46023 8.96192 7.3154 9.41472 6.94727 9.60449C6.57909 9.79422 6.12628 9.6494 5.93652 9.28125C5.61713 8.66145 5.4375 7.95939 5.4375 7.21875C5.4375 4.72485 7.47485 2.6875 9.96875 2.6875H12.0312Z" fill="#707A83"/></svg>';
        const underlineIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.334 18.5C18.7479 18.5004 19.084 18.836 19.084 19.25C19.084 19.664 18.7479 19.9996 18.334 20H3.66699C3.25278 20 2.91699 19.6642 2.91699 19.25C2.91699 18.8358 3.25278 18.5 3.66699 18.5H18.334Z" fill="#707A83"/><path d="M16.5 2C16.9142 2 17.25 2.33579 17.25 2.75V9.16699C17.2499 10.8245 16.591 12.4139 15.4189 13.5859C14.2469 14.7579 12.6575 15.417 11 15.417C9.34247 15.417 7.75314 14.7579 6.58105 13.5859C5.40903 12.4139 4.75009 10.8245 4.75 9.16699V2.75C4.75 2.33579 5.08579 2 5.5 2C5.91421 2 6.25 2.33579 6.25 2.75V9.16699C6.25009 10.4267 6.75088 11.6347 7.6416 12.5254C8.53238 13.4161 9.7403 13.917 11 13.917C12.2597 13.917 13.4676 13.4161 14.3584 12.5254C15.2491 11.6347 15.7499 10.4267 15.75 9.16699V2.75C15.75 2.33579 16.0858 2 16.5 2Z" fill="#707A83"/></svg>';
        const quoteIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.7002 3.65039C8.21285 3.65046 8.69041 3.87329 9.03125 4.24512C9.36994 4.61478 9.5498 5.1036 9.5498 5.60059V11C9.5498 12.5956 9.25596 13.9528 8.46484 15.1611C7.68229 16.3563 6.4632 17.3296 4.75977 18.2588C4.39633 18.457 3.94071 18.3231 3.74219 17.96C3.54388 17.5964 3.67753 17.1408 4.04102 16.9424C5.63696 16.0718 6.61759 15.2444 7.20996 14.3398C7.68479 13.6146 7.93975 12.7885 8.01953 11.75H3.2998C2.78726 11.7499 2.31053 11.527 1.96973 11.1553C1.631 10.7857 1.45029 10.2977 1.4502 9.80078V5.60059C1.4502 5.10346 1.63083 4.61482 1.96973 4.24512C2.31052 3.87345 2.7873 3.6505 3.2998 3.65039H7.7002ZM3.2998 5.15039C3.2292 5.1505 3.14672 5.18082 3.0752 5.25879C3.00155 5.33918 2.9502 5.46125 2.9502 5.60059V9.80078C2.95029 9.94001 3.00158 10.0623 3.0752 10.1426C3.14668 10.2204 3.22927 10.2499 3.2998 10.25H8.0498V5.60059C8.0498 5.46127 7.99843 5.33918 7.9248 5.25879C7.85322 5.18075 7.77084 5.15046 7.7002 5.15039H3.2998Z" fill="#707A83"/><path fill-rule="evenodd" clip-rule="evenodd" d="M18.7002 3.65039C19.2129 3.65046 19.6904 3.87329 20.0312 4.24512C20.3699 4.61478 20.5498 5.10361 20.5498 5.60059V11C20.5498 12.5956 20.256 13.9528 19.4648 15.1611C18.6823 16.3563 17.4632 17.3296 15.7598 18.2588C15.3963 18.457 14.9407 18.3231 14.7422 17.96C14.5439 17.5964 14.6775 17.1408 15.041 16.9424C16.637 16.0718 17.6176 15.2444 18.21 14.3398C18.6848 13.6146 18.9398 12.7885 19.0195 11.75H14.2998C13.7873 11.7499 13.3105 11.527 12.9697 11.1553C12.631 10.7857 12.4503 10.2977 12.4502 9.80078V5.60059C12.4502 5.10346 12.6308 4.61482 12.9697 4.24512C13.3105 3.87345 13.7873 3.6505 14.2998 3.65039H18.7002ZM14.2998 5.15039C14.2292 5.1505 14.1467 5.18082 14.0752 5.25879C14.0016 5.33918 13.9502 5.46125 13.9502 5.60059V9.80078C13.9503 9.94001 14.0016 10.0623 14.0752 10.1426C14.1467 10.2204 14.2293 10.2499 14.2998 10.25H19.0498V5.60059C19.0498 5.46127 18.9984 5.33918 18.9248 5.25879C18.8532 5.18075 18.7708 5.15046 18.7002 5.15039H14.2998Z" fill="#707A83"/></svg>';
        const sendCommentIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.0693 0.0839539C21.2155 -0.316538 22.3165 0.784532 21.916 1.93073L15.2318 21.0302C14.7974 22.2689 13.0714 22.3389 12.5389 21.1397L9.31353 13.8834L13.8532 9.34265C14.0026 9.18225 14.084 8.97011 14.0801 8.75091C14.0763 8.53171 13.9875 8.32257 13.8325 8.16755C13.6774 8.01252 13.4683 7.92372 13.2491 7.91986C13.0299 7.91599 12.8178 7.99735 12.6574 8.14681L8.11657 12.6865L0.860336 9.4611C-0.338883 8.92749 -0.26781 7.20255 0.969766 6.76822L20.0693 0.0839539Z" fill="#22A475"/></svg>';

        const paperclipEscaped = this.escapeForJsString(paperclipIcon);
        const orderedListEscaped = this.escapeForJsString(orderedListIcon);
        const unorderedListEscaped = this.escapeForJsString(unorderedListIcon);
        const screenshotEscaped = this.escapeForJsString(screenshotIcon);
        const boldEscaped = this.escapeForJsString(boldIcon);
        const italicEscaped = this.escapeForJsString(italicIcon);
        const strikeThroughEscaped = this.escapeForJsString(strikeThroughIcon);
        const underlineEscaped = this.escapeForJsString(underlineIcon);
        const quoteEscaped = this.escapeForJsString(quoteIcon);
        const sendCommentEscaped = this.escapeForJsString(sendCommentIcon);
        return `<!DOCTYPE html>
            <html>
            <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            html, body { height: 100%; font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: transparent; }
            #editor-container { min-height: 178px; background: #fff; border-radius: 4px; }
            .tox-tinymce { border: none !important; position: absolute !important; height: 100% !important;}
            .tox-editor-header { border-bottom: none !important; }
            .tox-toolbar__group {display: inline-flex !important; width: 90% !important; justify-content: space-around}
            </style>
            </head>
            <body>
            <div id="editor-container">
            <textarea id="tinymce-editor">${content}</textarea>
            </div>
            <script src="https://doboard.com/tinymce/tinymce.min.js"><\/script>
            <script>
            (function() {
                
            const savedContent = "${jsContent}";
                function initTinyMCE() {
                if (typeof window.tinymce === "undefined") { setTimeout(initTinyMCE, 100); return; }
                window.tinymce.IconManager.add("icon_pack_SpotFix", {
                     icons: {
                        "paperclip": "${paperclipEscaped}",
                        "ordered-list": "${orderedListEscaped}",
                        "unordered-list": "${unorderedListEscaped}",
                        "screenshot": "${screenshotEscaped}",
                        "bold": "${boldEscaped}",
                        "italic": "${italicEscaped}",
                        "strike-through": "${strikeThroughEscaped}",
                        "underline": "${underlineEscaped}",
                        "quote": "${quoteEscaped}",
                        "sendComment": "${sendCommentEscaped}"
                    }
                });
                window.tinymce.init({
                license_key: 'gpl',
                target: document.getElementById("tinymce-editor"),
                icons: "icon_pack_SpotFix",
                plugins: 'link lists',
                menubar: false,
                statusbar: false,
                toolbar_location: "bottom",
                height: 188,
                width: "100%",
                placeholder: "Describe the issue using at least 10 characters.",
                content_style: \`.mce-content-body[data-mce-placeholder]:not(.mce-visualblocks)::before {
                    color: #A9B1B8 !important;}\`,
                toolbar: "attachmentButton screenshotButton emoticons bullist numlist bold italic strikethrough underline blockquote",
                file_picker_types: "file image media",
                setup: function(editor) {
                editor.ui.registry.addButton("attachmentButton", { icon: "paperclip", tooltip: "Add file", onAction: function() { window.parent.postMessage({ type: "spotfix:tinymce-action", source: "spotfix-description-editor-iframe", action: "attachment", eventData: { type: "attachment" } }, "*"); } });
                editor.ui.registry.addButton("screenshotButton", { icon: "screenshot", tooltip: "Screenshot", onAction: function() { window.parent.postMessage({ type: "spotfix:tinymce-action", source: "spotfix-description-editor-iframe", action: "screenshot", eventData: { type: "screenshot" } }, "*"); } });
                editor.on("init", function() { if (savedContent && savedContent.trim() !== "") { editor.setContent(savedContent, { format: "html" }); editor.save(); } window.parent.postMessage({ type: "spotfix:tinymce-ready", source: "spotfix-description-editor-iframe" }, "*"); });
                editor.on("change", function() { const content = editor.getContent(); window.parent.postMessage({ type: "spotfix:tinymce-change", source: "spotfix-description-editor-iframe", content: content }, "*"); });
                editor.on("input undo redo", function() { const content = editor.getContent(); window.parent.postMessage({ type: "spotfix:tinymce-input", source: "spotfix-description-editor-iframe", content: content }, "*"); });
                }
                }).catch(function(error) { window.parent.postMessage({ type: "spotfix:tinymce-error", source: "spotfix-description-editor-iframe", error: error.message }, "*"); });
                }
                if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", initTinyMCE); } else { initTinyMCE(); }
                })()
                <\/script>
                </body>
                </html>`;
    }
    escapeForJsString(str) {
        if (!str) return '';
        return str
            .replace(/\\/g, '\\\\')
            .replace(/"/g, '\\"')
            .replace(/\$/g, '\\\\$')
            .replace(/'/g, "\\'")
            .replace(/\n/g, '\\n')
            .replace(/\r/g, '\\r')
            .replace(/\t/g, '\\t');
    }

    escapeHtml(html) {
        if (!html) return '';
        return html
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '"')
            .replace(/'/g, '&#039;');
    }

    escapeJs(str) {
        if (!str) return '';
        return str
            .replace(/\\/g, '\\\\')
            .replace(/'/g, "\\'")
            .replace(/"/g, '\\"')
            .replace(/\$/g, '\\\\$')
            .replace(/\n/g, '\\n')
            .replace(/\r/g, '\\r')
            .replace(/\t/g, '\\t')
            .replace(/</g, '\\u003c')
            .replace(/>/g, '\\u003e');
    }

    getContent() {
        if (!this.iframe) return '';
        const iframeWin = this.iframe.contentWindow;
        if (!iframeWin || !iframeWin.tinymce) return '';
        const editor = iframeWin.tinymce.get('tinymce-editor');
        return editor ? editor.getContent() : '';
    }

    setContent(content) {
        if (!this.iframe) return;
        const iframeWin = this.iframe.contentWindow;
        if (!iframeWin || !iframeWin.tinymce) return;
        const editor = iframeWin.tinymce.get('tinymce-editor');
        if (editor) {
            editor.setContent(content);
        }
    }

    focus() {
        if (!this.iframe) return;
        const iframeWin = this.iframe.contentWindow;
        if (!iframeWin || !iframeWin.tinymce) return;
        const editor = iframeWin.tinymce.get('tinymce-editor');
        if (editor) {
            editor.focus();
        }
    }

    remove() {
        if (!this.iframe) return;

        const targetElement = document.getElementById(this.targetId);
        if (targetElement) {
            targetElement.style.display = '';
        }

        if (this.wrapper && this.wrapper.parentElement) {
            this.wrapper.parentElement.removeChild(this.wrapper);
        }

        this.iframe = null;
        this.wrapper = null;
        this.editorReady = false;
    }
}

window.DescriptionEditorIframe = new DescriptionEditorIframe();

/**
 * SpotFix Message Editor Iframe
 * Creates iframe for TinyMCE editor for message input
 * Target: #doboard_task_widget-send_message_input_SpotFix
 */
class MessageEditorIframe {
    static instance = null;

    constructor() {
        if (MessageEditorIframe.instance) {
            return MessageEditorIframe.instance;
        }
        MessageEditorIframe.instance = this;

        this.iframe = null;
        this.wrapper = null;
        this.targetId = 'doboard_task_widget-send_message_input_SpotFix';
        this.editorReady = false;
        this.handlers = {};
        this.onReady = null;

        // Bind message handler
        this.bindMessageHandler();
    }

    bindMessageHandler() {
        window.addEventListener('message', (event) => {
            this.handleIframeMessage(event);
        });
    }

    handleIframeMessage(event) {
        const data = event.data;
        if (!data || !data.type || data.source !== 'spotfix-message-editor-iframe') return;

        switch (data.type) {
            case 'spotfix:tinymce-resize':
                if (this.iframe) {
                    this.iframe.style.height = data.height + 'px';
                }
                break;
            case 'spotfix:tinymce-ready':
                this.editorReady = true;
                if (this.onReady) {
                    this.onReady(this);
                }
                break;
            case 'spotfix:tinymce-change':
                const targetElement = document.getElementById(this.targetId);
                if (targetElement) {
                    targetElement.value = data.content;
                    targetElement.dispatchEvent(new Event('change', {bubbles: true}));
                }
                if (this.handlers && this.handlers.onChange) {
                    this.handlers.onChange(data.content);
                }
                break;
            case 'spotfix:tinymce-action':
                this.handleEditorAction(data);
                break;
            case 'spotfix:tinymce-error':
                console.error('Message Editor TinyMCE error:', data.error);
                break;
        }
    }

    handleEditorAction(data) {
        switch (data.action) {
            case 'attachment':
                if (this.handlers && this.handlers.onAttachmentClick) {
                    this.handlers.onAttachmentClick(data.eventData);
                }
                break;
            case 'screenshot':
                if (this.handlers && this.handlers.onScreenshotClick) {
                    this.handlers.onScreenshotClick(data.eventData);
                }
                break;
            case 'sendComment':
                if (this.handlers && this.handlers.onSendComment) {
                    this.handlers.onSendComment(data.eventData);
                }
                break;
        }
    }

    async create(options) {
        options = options || {};
        const targetElement = document.getElementById(this.targetId);
        if (!targetElement) {
            throw new Error('Target element with id "' + this.targetId + '" not found');
        }

        this.handlers = options.handlers || {};
        this.onReady = options.onReady;

        const existingWrapper = document.querySelector('.spotfix-message-wrapper');
        if (existingWrapper && existingWrapper.parentElement) {
            existingWrapper.remove();
        }

        this.iframe = document.createElement('iframe');
        this.iframe.id = 'spotfix-message-editor-iframe';
        this.iframe.className = 'spotfix-tinymce-iframe';
        this.iframe.style.cssText = 'width: 100%; border: none; background: transparent; margin-bottom: 0px !important;';

        const parent = targetElement.parentElement;

        this.wrapper = document.createElement('div');
        this.wrapper.className = 'spotfix-tinymce-wrapper spotfix-message-wrapper';
        this.wrapper.style.cssText = 'min-height: 107px; overflow-y: hidden;';

        targetElement.style.display = 'none';

        parent.insertBefore(this.wrapper, targetElement);
        this.wrapper.appendChild(this.iframe);

        await this.initializeContent(options.savedContent || '');

        return this.iframe;
    }

    initializeContent(savedContent) {
        const self = this;
        return new Promise(function (resolve, reject) {
            const escapedContent = self.escapeHtml(savedContent);
            const escapedJsContent = self.escapeJs(savedContent);

            // Build HTML content
            // Use srcdoc attribute instead of document.write()
            self.iframe.srcdoc = self.buildIframeHtml(escapedContent, escapedJsContent);

            const timeout = setTimeout(function () {
                reject(new Error('TinyMCE initialization timeout'));
            }, 10000);

            const messageHandler = function (event) {
                if (event.data && event.data.type === 'spotfix:tinymce-ready' &&
                    event.data.source === 'spotfix-message-editor-iframe') {
                    clearTimeout(timeout);
                    window.removeEventListener('message', messageHandler);
                    resolve(self.iframe);
                }
            };
            window.addEventListener('message', messageHandler);
        });
    }

    buildIframeHtml(content, jsContent) {
        const paperclipIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.4648 0.522461C15.6367 0.522493 16.7612 0.987773 17.5898 1.81641C18.4185 2.64507 18.8838 3.76952 18.8838 4.94141C18.8837 6.11309 18.4183 7.23685 17.5898 8.06543L9.15625 16.4902C8.6717 16.9747 8.01428 17.247 7.3291 17.2471C6.64372 17.2471 5.98563 16.9749 5.50098 16.4902C5.01634 16.0056 4.74414 15.3475 4.74414 14.6621C4.74422 13.9769 5.01652 13.3195 5.50098 12.835L13.2842 5.06152C13.5771 4.76897 14.052 4.7688 14.3447 5.06152C14.6374 5.35457 14.6377 5.83034 14.3447 6.12305L6.5625 13.8955C6.35922 14.0988 6.24422 14.3746 6.24414 14.6621C6.24414 14.9497 6.35916 15.2254 6.5625 15.4287C6.76585 15.632 7.04154 15.7471 7.3291 15.7471C7.61656 15.747 7.89243 15.632 8.0957 15.4287L16.5293 7.00488L16.7227 6.79102C17.1482 6.27169 17.3837 5.61868 17.3838 4.94141C17.3838 4.16735 17.0766 3.42431 16.5293 2.87695C15.982 2.32963 15.2389 2.02249 14.4648 2.02246C13.691 2.02253 12.9486 2.32984 12.4014 2.87695L3.97754 11.3018C3.08624 12.1931 2.58504 13.4016 2.58496 14.6621C2.58496 15.9227 3.08617 17.1321 3.97754 18.0234C4.86885 18.9146 6.0775 19.415 7.33789 19.415C8.59844 19.415 9.80788 18.9148 10.6992 18.0234L19.123 9.59961C19.4159 9.30678 19.8907 9.30674 20.1836 9.59961C20.4763 9.8925 20.4764 10.3673 20.1836 10.6602L11.7598 19.084C10.5871 20.2566 8.99626 20.915 7.33789 20.915C5.67955 20.915 4.08866 20.2566 2.91602 19.084C1.74348 17.9113 1.08496 16.3204 1.08496 14.6621C1.08504 13.004 1.74366 11.4138 2.91602 10.2412L11.3408 1.81641C12.1694 0.987987 13.2932 0.52253 14.4648 0.522461Z" fill="#707A83"/></svg>';
        const orderedListIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.20117 15.0879C3.36239 15.0879 3.50533 15.1152 3.62891 15.1699C3.75311 15.2246 3.84938 15.3007 3.91895 15.3965C3.98914 15.4915 4.02406 15.6 4.02344 15.7227C4.02486 15.8447 3.98351 15.9453 3.89844 16.0234C3.81392 16.1016 3.70614 16.1479 3.57617 16.1621V16.1787C3.75221 16.1979 3.88486 16.2521 3.97363 16.3408C4.06241 16.4289 4.10591 16.5403 4.10449 16.6738C4.10511 16.8015 4.06658 16.9151 3.98926 17.0137C3.91259 17.1121 3.80577 17.1891 3.66895 17.2451C3.53262 17.3012 3.37547 17.3301 3.19727 17.3301C3.02548 17.3301 2.87273 17.3001 2.73926 17.2412C2.60645 17.1816 2.50178 17.0995 2.42578 16.9951C2.34979 16.8907 2.31126 16.7704 2.31055 16.6348H2.90723C2.90794 16.6766 2.92051 16.7147 2.94531 16.748C2.9708 16.7806 3.00596 16.8058 3.0498 16.8242C3.09379 16.8427 3.14444 16.8525 3.20117 16.8525C3.25586 16.8525 3.30478 16.8424 3.34668 16.8232C3.38835 16.8034 3.42099 16.7759 3.44434 16.7412C3.46765 16.7065 3.47922 16.6667 3.47852 16.6221C3.47919 16.5781 3.46516 16.5389 3.4375 16.5049C3.41056 16.471 3.373 16.4439 3.32422 16.4248C3.27521 16.4056 3.21822 16.3965 3.1543 16.3965H2.93262V15.9873H3.1543C3.213 15.9873 3.26495 15.978 3.30957 15.959C3.35485 15.9399 3.3902 15.9128 3.41504 15.8789C3.44055 15.8449 3.45378 15.8056 3.45312 15.7617C3.45384 15.7191 3.44318 15.6811 3.42188 15.6484C3.40057 15.6158 3.37036 15.5907 3.33203 15.5723C3.29442 15.5538 3.25083 15.5439 3.20117 15.5439C3.14728 15.544 3.0992 15.5541 3.05664 15.5732C3.01479 15.5924 2.98117 15.6183 2.95703 15.6523C2.93296 15.6863 2.92071 15.7257 2.91992 15.7695H2.35352C2.3543 15.6362 2.39053 15.5182 2.46289 15.416C2.53604 15.3138 2.63657 15.234 2.76367 15.1758C2.89074 15.1176 3.03649 15.0879 3.20117 15.0879Z" fill="#707A83"/><path d="M19.25 15.75C19.6641 15.7502 20 16.0859 20 16.5C20 16.9141 19.6641 17.2498 19.25 17.25H7.33301C6.91896 17.2498 6.58301 16.9141 6.58301 16.5C6.58301 16.0859 6.91896 15.7502 7.33301 15.75H19.25Z" fill="#707A83"/><path d="M3.13965 9.58789C3.31434 9.5879 3.46593 9.61577 3.59375 9.67188C3.72211 9.72721 3.82106 9.80558 3.89062 9.90625C3.96094 10.0071 3.99609 10.1261 3.99609 10.2617C3.99606 10.3454 3.97904 10.4288 3.94434 10.5117C3.90959 10.594 3.84681 10.6852 3.75684 10.7852C3.66666 10.8853 3.53819 11.0051 3.37207 11.1436L3.16699 11.3145V11.3271H4.01953V11.7998H2.34473V11.374L3.15918 10.7002C3.21301 10.6556 3.2586 10.6132 3.29688 10.5742C3.33592 10.5345 3.36613 10.494 3.38672 10.4521C3.40803 10.4102 3.41895 10.3636 3.41895 10.3125C3.41893 10.2566 3.40684 10.2086 3.38281 10.1689C3.35938 10.1292 3.32608 10.0985 3.28418 10.0771C3.24235 10.0552 3.19421 10.044 3.13965 10.0439C3.0851 10.0439 3.03694 10.0552 2.99512 10.0771C2.95394 10.0992 2.92116 10.1312 2.89844 10.1738C2.87571 10.2164 2.86426 10.269 2.86426 10.3301H2.30176C2.30176 10.1768 2.33651 10.0443 2.40527 9.93359C2.47413 9.82286 2.57165 9.73739 2.69727 9.67773C2.82298 9.61808 2.97061 9.58789 3.13965 9.58789Z" fill="#707A83"/><path d="M19.25 10.25C19.6641 10.2502 20 10.5859 20 11C20 11.4141 19.6641 11.7498 19.25 11.75H7.33301C6.91896 11.7498 6.58301 11.4141 6.58301 11C6.58301 10.5859 6.91896 10.2502 7.33301 10.25H19.25Z" fill="#707A83"/><path d="M3.41406 6.2998H2.82227V4.66309H2.80957L2.33203 4.94922V4.44629L2.86914 4.11816H3.41406V6.2998Z" fill="#707A83"/><path d="M19.25 4.75C19.6641 4.75018 20 5.0859 20 5.5C20 5.9141 19.6641 6.24982 19.25 6.25H7.33301C6.91896 6.2498 6.58301 5.91409 6.58301 5.5C6.58301 5.08591 6.91896 4.7502 7.33301 4.75H19.25Z" fill="#707A83"/></svg>';
        const unorderedListIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.75879 15.75C3.17279 15.7502 3.50879 16.0859 3.50879 16.5C3.50879 16.9141 3.17279 17.2498 2.75879 17.25H2.75C2.33579 17.25 2 16.9142 2 16.5C2 16.0858 2.33579 15.75 2.75 15.75H2.75879Z" fill="#707A83"/><path d="M19.25 15.75C19.6641 15.7502 20 16.0859 20 16.5C20 16.9141 19.6641 17.2498 19.25 17.25H7.33301C6.91896 17.2498 6.58301 16.9141 6.58301 16.5C6.58301 16.0859 6.91896 15.7502 7.33301 15.75H19.25Z" fill="#707A83"/><path d="M2.75879 10.25C3.17279 10.2502 3.50879 10.5859 3.50879 11C3.50879 11.4141 3.17279 11.7498 2.75879 11.75H2.75C2.33579 11.75 2 11.4142 2 11C2 10.5858 2.33579 10.25 2.75 10.25H2.75879Z" fill="#707A83"/><path d="M19.25 10.25C19.6641 10.2502 20 10.5859 20 11C20 11.4141 19.6641 11.7498 19.25 11.75H7.33301C6.91896 11.7498 6.58301 11.4141 6.58301 11C6.58301 10.5859 6.91896 10.2502 7.33301 10.25H19.25Z" fill="#707A83"/><path d="M2.75879 4.75C3.17279 4.75025 3.50879 5.08594 3.50879 5.5C3.50879 5.91406 3.17279 6.24975 2.75879 6.25H2.75C2.33579 6.25 2 5.91421 2 5.5C2 5.08579 2.33579 4.75 2.75 4.75H2.75879Z" fill="#707A83"/><path d="M19.25 4.75C19.6641 4.75018 20 5.0859 20 5.5C20 5.9141 19.6641 6.24982 19.25 6.25H7.33301C6.91896 6.2498 6.58301 5.91409 6.58301 5.5C6.58301 5.08591 6.91896 4.7502 7.33301 4.75H19.25Z" fill="#707A83"/></svg>';
        const screenshotIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M14.667 13C15.352 13.0001 16.0088 13.2724 16.4932 13.7568C16.9776 14.2412 17.2499 14.898 17.25 15.583C17.25 16.2682 16.9776 16.9257 16.4932 17.4102C16.0088 17.8944 15.3519 18.1669 14.667 18.167C13.9818 18.167 13.3243 17.8946 12.8398 17.4102C12.3554 16.9257 12.083 16.2682 12.083 15.583C12.0831 14.8981 12.3556 14.2412 12.8398 13.7568C13.3243 13.2724 13.9818 13 14.667 13ZM14.667 14.5C14.3797 14.5 14.1036 14.6142 13.9004 14.8174C13.6974 15.0205 13.5831 15.2959 13.583 15.583C13.583 15.8703 13.6972 16.1464 13.9004 16.3496C14.1036 16.5528 14.3797 16.667 14.667 16.667C14.9541 16.6669 15.2295 16.5526 15.4326 16.3496C15.6358 16.1464 15.75 15.8703 15.75 15.583C15.7499 15.2958 15.6357 15.0205 15.4326 14.8174C15.2295 14.6143 14.9542 14.5001 14.667 14.5Z" fill="#707A83"/><path fill-rule="evenodd" clip-rule="evenodd" d="M16.4551 9.34277C16.562 9.35633 16.6673 9.38342 16.7676 9.42285L16.915 9.49219L17.0518 9.57812C17.1393 9.6412 17.2188 9.71518 17.2881 9.79785L17.3848 9.92871L18.6504 11.8945H19.6172C19.745 11.8946 19.8722 11.9132 19.9941 11.9502L20.1143 11.9932L20.2295 12.0479C20.3045 12.088 20.3756 12.1355 20.4414 12.1895L20.5361 12.2754L20.6221 12.3691C20.676 12.4349 20.7236 12.506 20.7637 12.5811L20.8184 12.6963L20.8613 12.8174C20.8982 12.9393 20.917 13.0665 20.917 13.1943V19.6162C20.917 19.7869 20.8837 19.9566 20.8184 20.1143C20.7531 20.2717 20.6566 20.4146 20.5361 20.5352C20.4155 20.6558 20.2719 20.7521 20.1143 20.8174C19.9568 20.8826 19.7876 20.9159 19.6172 20.916H9.7168C9.54633 20.916 9.37725 20.8826 9.21973 20.8174C9.06208 20.7521 8.91853 20.6558 8.79785 20.5352C8.67731 20.4146 8.58092 20.2718 8.51562 20.1143C8.45029 19.9565 8.41699 19.7869 8.41699 19.6162V13.1943C8.41699 12.8496 8.55416 12.5192 8.79785 12.2754L8.89355 12.1885C9.12475 11.9993 9.41542 11.8946 9.7168 11.8945H10.6836L11.9492 9.92871L12.0459 9.79785C12.1498 9.67401 12.2763 9.57012 12.4189 9.49219C12.6096 9.38824 12.8239 9.33318 13.041 9.33301H16.293L16.4551 9.34277ZM11.8848 12.7988C11.7672 12.9812 11.6054 13.1313 11.415 13.2354C11.2245 13.3393 11.0101 13.3943 10.793 13.3945H9.91699V19.416H19.417V13.3945H18.541C18.3239 13.3944 18.1096 13.3393 17.9189 13.2354C17.7285 13.1314 17.5668 12.9812 17.4492 12.7988L16.1836 10.833H13.1504L11.8848 12.7988Z" fill="#707A83"/><path d="M2.75 15.75C3.16421 15.75 3.5 16.0858 3.5 16.5V18.5H5.04199C5.45606 18.5002 5.79199 18.8359 5.79199 19.25C5.79199 19.6641 5.45606 19.9998 5.04199 20H2.75C2.33579 20 2 19.6642 2 19.25V16.5C2 16.0858 2.33579 15.75 2.75 15.75Z" fill="#707A83"/><path d="M2.75 7.95801C3.1641 7.95801 3.49982 8.29394 3.5 8.70801V13.292C3.49982 13.7061 3.16411 14.042 2.75 14.042C2.33589 14.042 2.00018 13.7061 2 13.292V8.70801C2.00018 8.29394 2.3359 7.95801 2.75 7.95801Z" fill="#707A83"/><path d="M19.25 7.04199C19.6642 7.04199 20 7.37778 20 7.79199V9.16699C19.9998 9.58106 19.6641 9.91699 19.25 9.91699C18.8359 9.91699 18.5002 9.58106 18.5 9.16699V7.79199C18.5 7.37778 18.8358 7.04199 19.25 7.04199Z" fill="#707A83"/><path d="M5.5 2C5.91421 2 6.25 2.33579 6.25 2.75C6.25 3.16421 5.91421 3.5 5.5 3.5H3.5V5.5C3.5 5.91421 3.16421 6.25 2.75 6.25C2.33579 6.25 2 5.91421 2 5.5V2.75C2 2.33579 2.33579 2 2.75 2H5.5Z" fill="#707A83"/><path d="M19.25 2C19.6642 2 20 2.33579 20 2.75V5.04199C19.9998 5.45606 19.6641 5.79199 19.25 5.79199C18.8359 5.79199 18.5002 5.45606 18.5 5.04199V3.5H16.5C16.0858 3.5 15.75 3.16421 15.75 2.75C15.75 2.33579 16.0858 2 16.5 2H19.25Z" fill="#707A83"/><path d="M13.292 2C13.7061 2.00018 14.042 2.33589 14.042 2.75C14.042 3.16411 13.7061 3.49982 13.292 3.5H8.70801C8.29394 3.49982 7.95801 3.1641 7.95801 2.75C7.95801 2.3359 8.29394 2.00018 8.70801 2H13.292Z" fill="#707A83"/></svg>';
        const boldIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.833 2.91699C14.0044 2.91699 15.1278 3.38265 15.9561 4.21094C16.7843 5.03922 17.25 6.16261 17.25 7.33398C17.2499 8.50524 16.7843 9.62882 15.9561 10.457C15.8706 10.5424 15.7809 10.6226 15.6895 10.7002C16.1237 10.9126 16.5248 11.1957 16.873 11.5439C17.7012 12.3722 18.167 13.4957 18.167 14.667C18.1669 15.8382 17.7013 16.9618 16.873 17.79C16.0448 18.6182 14.9213 19.083 13.75 19.083H5.5C5.08579 19.083 4.75 18.7472 4.75 18.333V3.66699C4.75 3.25278 5.08579 2.91699 5.5 2.91699H12.833ZM6.25 17.583H13.75C14.5235 17.583 15.2655 17.2764 15.8125 16.7295C16.3594 16.1826 16.6669 15.4404 16.667 14.667C16.667 13.8935 16.3594 13.1515 15.8125 12.6045C15.2655 12.0575 14.5235 11.75 13.75 11.75H6.25V17.583ZM6.25 10.25H12.833C13.6064 10.25 14.3486 9.94326 14.8955 9.39648C15.4424 8.84958 15.7499 8.10741 15.75 7.33398C15.75 6.56044 15.4425 5.81847 14.8955 5.27148C14.3485 4.7245 13.6066 4.41699 12.833 4.41699H6.25V10.25Z" fill="#707A83"/></svg>';
        const italicIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.417 2.91699C17.831 2.91719 18.167 3.2529 18.167 3.66699C18.167 4.08108 17.831 4.41679 17.417 4.41699H14.2695L9.33203 17.583H12.833C13.2472 17.583 13.583 17.9188 13.583 18.333C13.583 18.7472 13.2472 19.083 12.833 19.083H4.58301C4.16896 19.0828 3.83301 18.7471 3.83301 18.333C3.83301 17.9189 4.16896 17.5832 4.58301 17.583H7.73047L12.668 4.41699H9.16699C8.75278 4.41699 8.41699 4.08121 8.41699 3.66699C8.41699 3.25278 8.75278 2.91699 9.16699 2.91699H17.417Z" fill="#707A83"/></svg>';
        const strikeThroughIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.875 10.25C18.2892 10.25 18.625 10.5858 18.625 11C18.625 11.4142 18.2892 11.75 17.875 11.75H15.3926C16.1188 12.5542 16.5625 13.6179 16.5625 14.7812C16.5625 17.2751 14.5251 19.3124 12.0312 19.3125H9.96875C7.61343 19.3124 5.66563 17.4955 5.45605 15.1934C5.41856 14.781 5.72253 14.4157 6.13477 14.3779C6.54713 14.3404 6.91247 14.6443 6.9502 15.0566C7.09006 16.5946 8.39732 17.8124 9.96875 17.8125H12.0312C13.6966 17.8124 15.0625 16.4467 15.0625 14.7812C15.0625 13.1158 13.6966 11.7501 12.0312 11.75H4.125C3.71079 11.75 3.375 11.4142 3.375 11C3.375 10.5858 3.71079 10.25 4.125 10.25H17.875Z" fill="#707A83"/><path d="M12.0312 2.6875C14.3869 2.6875 16.3337 4.50478 16.5439 6.80664C16.5816 7.21903 16.2776 7.58424 15.8652 7.62207C15.4528 7.65973 15.0875 7.35577 15.0498 6.94336C14.9093 5.40491 13.6025 4.1875 12.0312 4.1875H9.96875C8.30328 4.1875 6.9375 5.55328 6.9375 7.21875C6.9375 7.71424 7.05778 8.18093 7.27051 8.59375C7.46023 8.96192 7.3154 9.41472 6.94727 9.60449C6.57909 9.79422 6.12628 9.6494 5.93652 9.28125C5.61713 8.66145 5.4375 7.95939 5.4375 7.21875C5.4375 4.72485 7.47485 2.6875 9.96875 2.6875H12.0312Z" fill="#707A83"/></svg>';
        const underlineIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.334 18.5C18.7479 18.5004 19.084 18.836 19.084 19.25C19.084 19.664 18.7479 19.9996 18.334 20H3.66699C3.25278 20 2.91699 19.6642 2.91699 19.25C2.91699 18.8358 3.25278 18.5 3.66699 18.5H18.334Z" fill="#707A83"/><path d="M16.5 2C16.9142 2 17.25 2.33579 17.25 2.75V9.16699C17.2499 10.8245 16.591 12.4139 15.4189 13.5859C14.2469 14.7579 12.6575 15.417 11 15.417C9.34247 15.417 7.75314 14.7579 6.58105 13.5859C5.40903 12.4139 4.75009 10.8245 4.75 9.16699V2.75C4.75 2.33579 5.08579 2 5.5 2C5.91421 2 6.25 2.33579 6.25 2.75V9.16699C6.25009 10.4267 6.75088 11.6347 7.6416 12.5254C8.53238 13.4161 9.7403 13.917 11 13.917C12.2597 13.917 13.4676 13.4161 14.3584 12.5254C15.2491 11.6347 15.7499 10.4267 15.75 9.16699V2.75C15.75 2.33579 16.0858 2 16.5 2Z" fill="#707A83"/></svg>';
        const quoteIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.7002 3.65039C8.21285 3.65046 8.69041 3.87329 9.03125 4.24512C9.36994 4.61478 9.5498 5.1036 9.5498 5.60059V11C9.5498 12.5956 9.25596 13.9528 8.46484 15.1611C7.68229 16.3563 6.4632 17.3296 4.75977 18.2588C4.39633 18.457 3.94071 18.3231 3.74219 17.96C3.54388 17.5964 3.67753 17.1408 4.04102 16.9424C5.63696 16.0718 6.61759 15.2444 7.20996 14.3398C7.68479 13.6146 7.93975 12.7885 8.01953 11.75H3.2998C2.78726 11.7499 2.31053 11.527 1.96973 11.1553C1.631 10.7857 1.45029 10.2977 1.4502 9.80078V5.60059C1.4502 5.10346 1.63083 4.61482 1.96973 4.24512C2.31052 3.87345 2.7873 3.6505 3.2998 3.65039H7.7002ZM3.2998 5.15039C3.2292 5.1505 3.14672 5.18082 3.0752 5.25879C3.00155 5.33918 2.9502 5.46125 2.9502 5.60059V9.80078C2.95029 9.94001 3.00158 10.0623 3.0752 10.1426C3.14668 10.2204 3.22927 10.2499 3.2998 10.25H8.0498V5.60059C8.0498 5.46127 7.99843 5.33918 7.9248 5.25879C7.85322 5.18075 7.77084 5.15046 7.7002 5.15039H3.2998Z" fill="#707A83"/><path fill-rule="evenodd" clip-rule="evenodd" d="M18.7002 3.65039C19.2129 3.65046 19.6904 3.87329 20.0312 4.24512C20.3699 4.61478 20.5498 5.10361 20.5498 5.60059V11C20.5498 12.5956 20.256 13.9528 19.4648 15.1611C18.6823 16.3563 17.4632 17.3296 15.7598 18.2588C15.3963 18.457 14.9407 18.3231 14.7422 17.96C14.5439 17.5964 14.6775 17.1408 15.041 16.9424C16.637 16.0718 17.6176 15.2444 18.21 14.3398C18.6848 13.6146 18.9398 12.7885 19.0195 11.75H14.2998C13.7873 11.7499 13.3105 11.527 12.9697 11.1553C12.631 10.7857 12.4503 10.2977 12.4502 9.80078V5.60059C12.4502 5.10346 12.6308 4.61482 12.9697 4.24512C13.3105 3.87345 13.7873 3.6505 14.2998 3.65039H18.7002ZM14.2998 5.15039C14.2292 5.1505 14.1467 5.18082 14.0752 5.25879C14.0016 5.33918 13.9502 5.46125 13.9502 5.60059V9.80078C13.9503 9.94001 14.0016 10.0623 14.0752 10.1426C14.1467 10.2204 14.2293 10.2499 14.2998 10.25H19.0498V5.60059C19.0498 5.46127 18.9984 5.33918 18.9248 5.25879C18.8532 5.18075 18.7708 5.15046 18.7002 5.15039H14.2998Z" fill="#707A83"/></svg>';
        const sendCommentIcon = '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.0693 0.0839539C21.2155 -0.316538 22.3165 0.784532 21.916 1.93073L15.2318 21.0302C14.7974 22.2689 13.0714 22.3389 12.5389 21.1397L9.31353 13.8834L13.8532 9.34265C14.0026 9.18225 14.084 8.97011 14.0801 8.75091C14.0763 8.53171 13.9875 8.32257 13.8325 8.16755C13.6774 8.01252 13.4683 7.92372 13.2491 7.91986C13.0299 7.91599 12.8178 7.99735 12.6574 8.14681L8.11657 12.6865L0.860336 9.4611C-0.338883 8.92749 -0.26781 7.20255 0.969766 6.76822L20.0693 0.0839539Z" fill="#22A475"/></svg>';

        const paperclipEscaped = this.escapeForJsString(paperclipIcon);
        const orderedListEscaped = this.escapeForJsString(orderedListIcon);
        const unorderedListEscaped = this.escapeForJsString(unorderedListIcon);
        const screenshotEscaped = this.escapeForJsString(screenshotIcon);
        const boldEscaped = this.escapeForJsString(boldIcon);
        const italicEscaped = this.escapeForJsString(italicIcon);
        const strikeThroughEscaped = this.escapeForJsString(strikeThroughIcon);
        const underlineEscaped = this.escapeForJsString(underlineIcon);
        const quoteEscaped = this.escapeForJsString(quoteIcon);
        const sendCommentEscaped = this.escapeForJsString(sendCommentIcon);

        return `<!DOCTYPE html>
                    <html>
                    <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1">
                    <style>
                    * { margin: 0; padding: 0; }
                    html, body { font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: transparent; }
                    #editor-container { min-height: 107px }
                    .tox-tinymce { border: none !important; }
                    .tox-editor-header { border-bottom: none !important; }
                    .tox-toolbar__group {display: inline-flex !important; width: 100% !important; justify-content: space-evenly;}
                    body[data-mce-placeholder]:not(.mce-content-body:not([data-mce-placeholder]))::before { color: #707A83 !important; }
                   
                    </style>
                    </head>
                    <body>
                    <div id="editor-container">
                    <textarea id="tinymce-editor">${content}</textarea>
                    </div>
                    <script src="https://doboard.com/tinymce/tinymce.min.js"><\/script>
                    <script>
                    (function() {
                    const savedContent = "${jsContent}";
                    function initTinyMCE() {
                    if (typeof window.tinymce === "undefined") { setTimeout(initTinyMCE, 100); return; }
                    window.tinymce.IconManager.add("icon_pack_SpotFix", {
                    icons: {
                        "paperclip": "${paperclipEscaped}",
                        "ordered-list": "${orderedListEscaped}",
                        "unordered-list": "${unorderedListEscaped}",
                        "screenshot": "${screenshotEscaped}",
                        "bold": "${boldEscaped}",
                        "italic": "${italicEscaped}",
                        "strike-through": "${strikeThroughEscaped}",
                        "underline": "${underlineEscaped}",
                        "quote": "${quoteEscaped}",
                        "sendComment": "${sendCommentEscaped}"
                    }
                    });
                    window.tinymce.init({
                    license_key: 'gpl',
                    
                    target: document.getElementById("tinymce-editor"),
                    icons: "icon_pack_SpotFix",
                    menubar: false,
                    placeholder: "Write a message...",
                    statusbar: false,
                  content_style: \`body[data-mce-placeholder]:not(.mce-content-body:not([data-mce-placeholder]))::before {
                        color: #707A83 !important;}
                        body {background-color: #F3F6F9;}\`,
                    toolbar_location: "bottom",
                    toolbar: "attachmentButton screenshotButton emoticons bullist numlist bold italic strikethrough underline blockquote sendCommentButton",
                    plugins: 'link lists autoresize',
                    min_height: 100,
                    max_height: 200,
                    autoresize_bottom_margin: 0,
                    resize: false,
                    file_picker_types: "file image media",
                    setup: function(editor) {
                        function updateHeight() {
                    const height = document.body.scrollHeight;
               
                    window.parent.postMessage({
                        type: "spotfix:tinymce-resize",
                        source: "spotfix-message-editor-iframe",
                        height: height
                    }, "*");
                    }
                    editor.ui.registry.addButton("attachmentButton", { icon: "paperclip", tooltip: "Add file", onAction: function() { window.parent.postMessage({ type: "spotfix:tinymce-action", source: "spotfix-message-editor-iframe", action: "attachment", eventData: { type: "attachment" } }, "*"); } });
                    editor.ui.registry.addButton("screenshotButton", { icon: "screenshot", tooltip: "Screenshot", onAction: function() { window.parent.postMessage({ type: "spotfix:tinymce-action", source: "spotfix-message-editor-iframe", action: "screenshot", eventData: { type: "screenshot" } }, "*"); } });
                    editor.ui.registry.addButton("sendCommentButton", { icon: "sendComment", tooltip: "Send comment", onAction: function() { const content = editor.getContent({ format: "html" }); window.parent.postMessage({ type: "spotfix:tinymce-action", source: "spotfix-message-editor-iframe", action: "sendComment", eventData: { type: "sendComment", content: content } }, "*"); } });
                    editor.on("init", function() {updateHeight(); if (savedContent && savedContent.trim() !== "") { editor.setContent(savedContent, { format: "html" }); editor.save(); } window.parent.postMessage({ type: "spotfix:tinymce-ready", source: "spotfix-message-editor-iframe" }, "*"); });
                    editor.on("change", function() {updateHeight(); const content = editor.getContent(); window.parent.postMessage({ type: "spotfix:tinymce-change", source: "spotfix-message-editor-iframe", content: content }, "*"); });
                    }
                    }).catch(function(error) { window.parent.postMessage({ type: "spotfix:tinymce-error", source: "spotfix-message-editor-iframe", error: error.message }, "*"); });
                    }
                    if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", initTinyMCE); } else { initTinyMCE(); }
                    })()
                    <\/script>
                    </body>
                    </html>

`;
    }

    escapeForJsString(str) {
        if (!str) return '';
        return str
            .replace(/\\/g, '\\\\')
            .replace(/"/g, '\\"')
            .replace(/\$/g, '\\\\$')
            .replace(/'/g, "\\'")
            .replace(/\n/g, '\\n')
            .replace(/\r/g, '\\r')
            .replace(/\t/g, '\\t');
    }

    escapeHtml(html) {
        if (!html) return '';
        return html
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '"')
            .replace(/'/g, '&#039;');
    }

    escapeJs(str) {
        if (!str) return '';
        return str
            .replace(/\\/g, '\\\\')
            .replace(/'/g, "\\'")
            .replace(/"/g, '\\"')
            .replace(/\$/g, '\\\\$')
            .replace(/\n/g, '\\n')
            .replace(/\r/g, '\\r')
            .replace(/\t/g, '\\t')
            .replace(/</g, '\\u003c')
            .replace(/>/g, '\\u003e');
    }

    getContent() {
        if (!this.iframe) return '';
        const iframeWin = this.iframe.contentWindow;
        if (!iframeWin || !iframeWin.tinymce) return '';
        const editor = iframeWin.tinymce.get('tinymce-editor');
        return editor ? editor.getContent() : '';
    }

    setContent(content) {
        if (!this.iframe) return;
        const iframeWin = this.iframe.contentWindow;
        if (!iframeWin || !iframeWin.tinymce) return;
        const editor = iframeWin.tinymce.get('tinymce-editor');
        if (editor) {
            editor.setContent(content);
        }
    }

    focus() {
        if (!this.iframe) return;
        const iframeWin = this.iframe.contentWindow;
        if (!iframeWin || !iframeWin.tinymce) return;
        const editor = iframeWin.tinymce.get('tinymce-editor');
        if (editor) {
            editor.focus();
        }
    }

    remove() {
        if (!this.iframe) return;

        const targetElement = document.getElementById(this.targetId);
        if (targetElement) {
            targetElement.style.display = '';
        }

        if (this.wrapper && this.wrapper.parentElement) {
            this.wrapper.parentElement.removeChild(this.wrapper);
        }

        this.iframe = null;
        this.wrapper = null;
        this.editorReady = false;
    }
}

window.MessageEditorIframe = new MessageEditorIframe();
