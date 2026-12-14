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

let spotFixCSS = `.doboard_task_widget-send_message_paperclip .doboard_task_widget-paperclip-tooltip::after{content:"";position:absolute;left:8%;top:100%;transform:translateX(-50%);pointer-events:none;background:0 0}.doboard_task_widget-send_message_paperclip .doboard_task_widget-paperclip-tooltip::after{border-left:8px solid transparent;border-right:8px solid transparent;border-top:8px solid #545b61;display:block}.doboard_task_widget-send_message_paperclip{position:relative}.doboard_task_widget-send_message_paperclip .doboard_task_widget-paperclip-tooltip{display:none;position:absolute;left:0;bottom:0;transform:translateX(-3%) translateY(-43px);background:#545b61;color:#fff;border:none;border-radius:3px;padding:10px 16px;font-size:13px;line-height:1.4;z-index:100;min-width:220px;max-width:320px;text-align:left;pointer-events:none;text-transform:none}.doboard_task_widget-send_message_paperclip:hover .doboard_task_widget-paperclip-tooltip{display:block}.doboard_task_widget *{font-family:Inter,sans-serif;font-weight:400;font-size:14px;line-height:130%;color:#40484f}.doboard_task_widget-header *{color:#252a2f;margin:0}.doboard_task_widget-header-icons{display:flex;gap:12px}.doboard_task_widget-close_btn{transform:translateY(-2px)}#openUserMenuButton{transform:scale(.85)}#maximizeWidgetContainer{transform:scale(.8)}.doboard_task_widget a{text-decoration:underline;color:#2f68b7}.doboard_task_widget a:hover{text-decoration:none}.doboard_task_widget{position:fixed;bottom:20px;z-index:9999;vertical-align:middle;transition:top .1s;transform:translateZ(0);-webkit-transform:translateZ(0);will-change:transform}.doboard_task_widget_cursor-pointer{cursor:pointer}.doboard_task_widget-container-maximize .doboard_task_widget-field{display:flex;justify-content:space-between;flex-wrap:wrap;column-gap:32px}.doboard_task_widget-container-maximize .doboard_task_widget-field .doboard_task_widget-submit_button{flex-grow:1;width:none;max-width:40%;min-width:300px!important}.doboard_task_widget-input-container-textarea .tox-tinymce{position:absolute}.doboard_task_widget-container-maximize{width:80vw!important;max-width:780px!important;max-height:75vh!important;min-height:75vh!important;display:flex;flex-direction:column;-moz-flex-direction:column}.doboard_task_widget-container{width:430px;max-height:calc(100vh - 40px);display:flex;flex-direction:column;-moz-flex-direction:column;min-height:490px}.doboard_task_widget-header{display:flex;min-height:41px;padding:0 16px;background-color:#f3f6f9;border-radius:8px 8px 0 0;border:1px solid #bbc7d1;border-bottom:none;justify-content:space-between;align-items:center;color:#fff}.doboard_task_widget-user_menu-header{display:flex;padding:16px 16px;border:1px #bbc7d1 solid;border-bottom-color:#ebf0f4;border-radius:8px 8px 0 0;flex-direction:column;align-items:center;color:#252a2f;background-color:#f3f6f9}.doboard_task_widget-user_menu-header-top{display:flex;height:fit-content;align-items:center;width:100%;justify-content:space-between}.doboard_task_widget-user_menu-header-avatar{max-width:60px;max-height:60px;width:60px;height:60px;border-radius:50%;margin-bottom:4px}.doboard_task_widget-task_menu-item,.doboard_task_widget-user_menu-item{display:flex;align-items:center;border-bottom:1px #ebf0f4 solid;padding:0 16px;height:52px}.doboard_task_widget-task_menu-item-link{height:auto;min-height:60px;padding-top:8px;padding-bottom:8px;box-sizing:border-box}.doboard_task_widget-task_menu-item-link>img{flex-shrink:0}.doboard_task_widget-task_menu-item-link-body{display:flex;flex-direction:column;flex:1 1 auto;min-width:0;font-weight:400;font-size:14px;color:#252a2f}.doboard_task_widget-task_menu-item-link-body a{font-weight:400;font-size:14px;overflow-wrap:anywhere;word-break:break-all}.doboard_task_widget-menu-footer{position:sticky;bottom:0;z-index:1;margin-top:12px;padding:16px;font-size:13px;background:#fff;border-top:1px solid #ebf0f4}.doboard_task_widget-content{flex:1;overflow-y:auto;background:#fff;border-radius:0 0 8px 8px;border:1px;border-style:none solid solid solid;border-color:#bbc7d1;box-shadow:0 4px 15px 8px #cacACA40;scrollbar-width:none;max-height:60vh}.doboard_task_widget-container-maximize .doboard_task_widget-content{max-height:inherit}.doboard_task_widget-element-container{margin-bottom:16px}.doboard_task_widget-element-container span{color:#707a83;font-size:12px;font-weight:400}.doboard_task_widget-wrap{box-shadow:none;position:fixed;right:-50px;padding:0;cursor:pointer;width:69px;height:52px;border-top-left-radius:4px;border-bottom-left-radius:4px;background-color:rgba(255,255,255,.9);border:1px #ebf0f4 solid;display:flex;align-items:center;justify-content:center}.doboard_task_widget-wrap img{width:32px;height:32px;transform:scaleX(-1)}.doboard_task_widget-wrap.hidden{display:none}.wrap_review{width:164px;min-width:164px;display:flex;flex-direction:column;height:fit-content}.wrap_review img{width:28px;height:28px;transform:scaleX(-1)}#doboard_task_widget_goToListButton{width:100%;padding-left:16px}#doboard_task_widget_goToListButton img{transform:none}#doboard_task_widget_goToListButton span{margin-left:16px;color:#707a83!important;font-weight:400;font-size:12px;text-transform:none!important}.wrap_review span{height:54px;display:flex;justify-content:flex-start;align-items:center}.wrap_review:hover{background-color:#fff}@media (max-width:480px){.doboard_task_widget-wrap{right:-70px}}#review_content_button_text{color:#d5991a;margin-left:6px;font-weight:600;font-size:14px;text-transform:none!important}.wrap_review::after{display:none}#doboard_task_widget-task_count{position:absolute;top:-12px;right:4px;width:22px;height:22px;opacity:1;background:#ef8b43;border-radius:50%;color:#fff;text-align:center;line-height:22px}#doboard_task_widget-task_count.hidden{width:0;height:0;opacity:0}.doboard_task_widget-input-container{position:relative;margin-bottom:16px}.doboard_task_widget-hidden,.doboard_task_widget-input-container.hidden{display:none!important}.doboard_task_widget-input-container .doboard_task_widget-field{padding:0 8px;border-radius:4px;border:1px solid #bbc7d1;outline:0!important;appearance:none;width:100%;height:40px;background:#fff;color:#000;max-width:-webkit-fill-available;max-width:-moz-available}.doboard_task_widget-field:focus{border-color:#2f68b7}.doboard_task_widget-input-container textarea.doboard_task_widget-field{min-height:94px;padding-top:11px;padding-bottom:11px}.doboard_task_widget-field+label{color:#252a2f;background:#fff;position:absolute;top:20px;left:8px;transform:translateY(-50%);transition:all .2s ease-in-out;pointer-events:none}.doboard_task_widget-field:focus+label,.doboard_task_widget-field:not(:placeholder-shown)+label{font-size:10px;top:0;left:12px;padding:0 4px;z-index:5}.doboard_task_widget-field:focus+label{color:#2f68b7}.doboard_task_widget-logged-user-name,.doboard_task_widget-login{margin-bottom:16px;border:1px solid #bbc7d1;border-radius:4px;padding:11px 8px 8px 8px}.doboard_task_widget-logged-user-name{display:flex;align-items:center}.doboard_task_widget-login.hidden{display:none}.doboard_task_widget-login .doboard_task_widget-accordion{height:0;overflow:hidden;opacity:0;transition:all .2s ease-in-out}.doboard_task_widget-login.active .doboard_task_widget-accordion{height:auto;overflow:visible;opacity:1}.doboard_task_widget-accordion i{font-size:12px}.doboard_task_widget-login .doboard_task_widget-input-container:last-child{margin-bottom:0}.doboard_task_widget-login-icon span b{font-weight:600;font-size:12px;display:inline}.doboard_task_widget-login-icon span span{font-size:12px;display:inline}.active .doboard_task_widget-login-icon span b{display:none}.active .doboard_task_widget-login-icon span span{display:none}.active .doboard_task_widget-login-icon img{display:none}.doboard_task_widget-login .doboard_task_widget-login-icon{display:inline-flex;position:relative;width:stretch;padding-right:24px;cursor:pointer}.doboard_task_widget-login .doboard_task_widget-login-icon span::after{position:absolute;top:12px;right:4px;content:"";display:block;width:10px;height:10px;transform:rotate(45deg);border:2px solid #40484f;border-radius:1px;border-top:none;border-left:none;transition:all .2s ease-in-out}.doboard_task_widget-login.active .doboard_task_widget-login-icon span::after{transform:rotate(-135deg);top:7px}.doboard_task_widget-login-icon.doboard_task_widget-login-icon-hidden span::after{display:none}.doboard_task_widget-logged-user-name b{font-weight:600}.doboard_task_widget-logged-user-name{font-size:12px}.doboard_task_widget-submit_button{min-height:48px;width:100%;max-width:500px;border-radius:6px;font-family:Inter,sans-serif;font-size:16px;line-height:150%;cursor:pointer;transition:all .2s ease-in-out;background:0 0;border:1px solid #22a475;color:#22a475;font-weight:600}.doboard_task_widget-submit_button:hover{background:#22a475;color:#fff}.doboard_task_widget-submit_button:disabled{background:rgba(117,148,138,.92);color:#fff;cursor:wait}.doboard_task_widget-submit_button.doboard_task_widget-submit_button-invalid:disabled{background:#bbc7d1;cursor:not-allowed}.doboard_task_widget-login-buttons-wrapper{display:flex;gap:10px;margin-bottom:10px}.doboard_task_widget-login-buttons-wrapper .doboard_task_widget-submit_button{margin-bottom:0;width:auto;min-height:32px;font-size:14px;padding:4px 12px}.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-forgot_password-black,.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-on_phantom_login_page{flex:1;background:#fff;border:1px solid #22a475;color:#22a475}.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-forgot_password-black:hover,.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-on_phantom_login_page:hover{background:#f0fdf4;color:#1c7857}.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-login_button,.doboard_task_widget-login-buttons-wrapper #doboard_task_widget-restore_password_button{flex:2}.doboard_task_widget-issue-title{display:inline-flex;flex-direction:column;transform:translateY(-2px);max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.doboard_task_widget-issue-title-text{display:block;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:center}.doboard_task_widget-container-maximize .doboard_task_widget-issue-title{max-width:max(200px,calc(100% - 260px))}.doboard_task_widget-issue-title>:last-child{color:#707a83;text-align:center;font-size:10px;font-weight:400}.doboard_task_widget-hidden_element{opacity:0}.doboard_task_widget-message-wrapper{border-radius:4px;padding:8px;margin-bottom:14px;display:grid;justify-items:center}.doboard_task_widget-message-wrapper.hidden{display:none}.doboard_task_widget-error_message{background:#fdd;border:1px solid #cf6868}.doboard_task_widget-notice_message{background:#dde9ff;border:1px solid #68a6cf}.doboard_task_widget-error_message-wrapper.hidden{display:none}#doboard_task_widget-error_message-header{font-weight:600}#doboard_task_widget-error_message{text-align:center}.doboard_task_widget-task_row{display:flex;max-height:67px;cursor:pointer;align-items:center;justify-content:space-between;padding:0 15px}.doboard_task_widget-task_row:last-child{margin-bottom:0}.doboard_task_widget-task-text_bold{font-weight:700}.doboard_task_widget-element_selection,.doboard_task_widget-image_selection,.doboard_task_widget-text_selection,.doboard_task_widget-text_selection.image-highlight>img{background:#fff07e}.doboard_task_widget-issues_list_empty{text-align:center;margin:20px 0}.doboard_task_widget-avatar_container{display:flex;height:44px;width:44px;border-radius:50%;background-repeat:no-repeat;background-position:center;background-size:100%}.doboard_task_widget-avatar_placeholder{min-height:44px;min-width:44px;border-radius:50%;font-size:24px;line-height:1.2083333333;padding:0;background:#1c7857;display:inline-grid;align-content:center;justify-content:center}.doboard_task_widget-avatar-initials{color:#fff;width:inherit;text-align:center}.doboard_task_widget-avatar{width:44px;height:44px;border-radius:50%;object-fit:cover}.doboard_task_widget-description_container{height:62px;width:calc(100% - 44px - 8px);border-bottom:1px solid #ebf0f4;margin-left:8px;padding-top:4px;cursor:default;display:flex;flex-direction:column;justify-content:center}.doboard_task_widget-task_row:last-child .doboard_task_widget-description_container{border-bottom:none}.doboard_task_widget-all_issues{padding-bottom:0}.doboard_task_widget-all_issues-container,.doboard_task_widget-concrete_issues-container{overflow:auto;max-height:85vh;display:none}.doboard_task_widget-all_issues-container{scrollbar-width:none;margin-top:10px;min-height:60vh}.doboard_task_widget-content.doboard_task_widget-concrete_issue{padding:0;display:flex;flex-direction:column}.doboard_task_widget-concrete_issues-container{padding:10px 16px 5px;flex-grow:1}.doboard_task_widget-all_issues-container::-webkit-scrollbar,.doboard_task_widget-all_issues::-webkit-scrollbar,.doboard_task_widget-concrete_issues-container::-webkit-scrollbar,.doboard_task_widget-content::-webkit-scrollbar{width:0}.doboard_task_widget-task_title{font-weight:700;display:flex;justify-content:space-between;align-items:center}.doboard_task_widget-task_title span{font-weight:700;display:inline-block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.doboard_task_widget-task_title-details{display:flex;max-width:calc(100% - 65px);align-items:center}.doboard_task_widget-task_title-unread_block{opacity:0;height:8px;width:8px;background:#f08c43;border-radius:50%;display:inline-block;font-size:8px;font-weight:600;position:relative}.doboard_task_widget-task_title-unread_block.unread{opacity:1}.doboard_task_widget-task_last_message{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:85%;height:36px}.doboard_task_widget-task_page_url{max-width:70%;height:30px;display:flex;align-items:flex-end}.doboard_task_widget-task_page_url a{color:#40484f;text-decoration:none;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.doboard_task_widget-bottom{display:flex;justify-content:space-between;align-items:flex-end}.doboard_task_widget-bottom-is-norelevant{padding:4px;border-radius:16px;background-color:#f3f6f9;text-align:center;color:#707a83;font-size:10px;font-weight:400}.doboard_task_widget-bottom-is-fixed{border-radius:10px;font-size:10px;font-weight:400;color:#1c7857;background:#ebfaf4 url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkiIGhlaWdodD0iMTkiIHZpZXdCb3g9IjAgMCAxOSAxOSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGQ9Ik03LjA4MTE5IDAuMjIzNDM0QzguOTkxNjkgLTAuMjA4MTY3IDEwLjk5MTMgLTAuMDExMjE5NCAxMi43ODA0IDAuNzg1OTM0QzEzLjE1ODQgMC45NTQ2MjQgMTMuMzI4NiAxLjM5ODAzIDEzLjE2MDMgMS43NzYxN0MxMi45OTE3IDIuMTU0MTkgMTIuNTQ4MiAyLjMyNDI0IDEyLjE3MDEgMi4xNTYwNUMxMC42NzY0IDEuNDkwNTIgOS4wMDcyNiAxLjMyNiA3LjQxMjI1IDEuNjg2MzJDNS44MTcxNyAyLjA0NjcxIDQuMzgwOTcgMi45MTI5NiAzLjMxODUgNC4xNTYwNUMyLjI1NjIzIDUuMzk5MDEgMS42MjQ0MSA2Ljk1MjI5IDEuNTE2NzQgOC41ODM3OUMxLjQwOTI0IDEwLjIxNTQgMS44MzE4NCAxMS44MzkgMi43MjE4MiAxMy4yMTA3QzMuNjExNzkgMTQuNTgyMiA0LjkyMTY0IDE1LjYyOTQgNi40NTUyMSAxNi4xOTYxQzcuOTg5MDIgMTYuNzYyNiA5LjY2NTUzIDE2LjgxODkgMTEuMjMzNSAxNi4zNTUzQzEyLjgwMTYgMTUuODkxNiAxNC4xNzgzIDE0LjkzMzUgMTUuMTU3NCAxMy42MjM4QzE2LjEzNjQgMTIuMzE0MiAxNi42NjYxIDEwLjcyMjcgMTYuNjY3MSA5LjA4NzY5TDE4LjE2NzEgOS4wODg2N0MxOC4xNjU4IDExLjA0NzEgMTcuNTMxMiAxMi45NTM2IDE2LjM1ODUgMTQuNTIyM0MxNS4xODU5IDE2LjA5MDcgMTMuNTM3MyAxNy4yMzg0IDExLjY1OTMgMTcuNzkzN0M5Ljc4MTEgMTguMzQ5MSA3Ljc3MjkzIDE4LjI4MiA1LjkzNTY4IDE3LjYwMzNDNC4wOTg1IDE2LjkyNDYgMi41MjkxMiAxNS42NzAxIDEuNDYzMDMgMTQuMDI3MUMwLjM5NzAzNSAxMi4zODQxIC0wLjEwOTEwOSAxMC40Mzk1IDAuMDE5NjY4MyA4LjQ4NTE1QzAuMTQ4NjA3IDYuNTMwOCAwLjkwNjMyMyA0LjY3MDMzIDIuMTc4ODUgMy4xODE0NEMzLjQ1MTM2IDEuNjkyNjggNS4xNzA4OCAwLjY1NTE2MiA3LjA4MTE5IDAuMjIzNDM0WiIgZmlsbD0iIzIyQTQ3NSIvPg0KPHBhdGggZD0iTTE2Ljg4NTkgMS44OTA0M0MxNy4xNzg2IDEuNTk3NTMgMTcuNjUzNCAxLjU5Nzg0IDE3Ljk0NjQgMS44OTA0M0MxOC4yMzkzIDIuMTgzMTYgMTguMjQwMSAyLjY1Nzk2IDE3Ljk0NzQgMi45NTA5N0w5LjYxMzQyIDExLjI5MjhDOS40NzI4MiAxMS40MzMzIDkuMjgxOTYgMTEuNTEyNCA5LjA4MzE1IDExLjUxMjVDOC44ODQzMiAxMS41MTI1IDguNjkzNDggMTEuNDMzMyA4LjU1Mjg3IDExLjI5MjhMNi4wNTI4NyA4Ljc5Mjc3QzUuNzYwMTQgOC40OTk5IDUuNzYwMTEgOC4wMjUwOCA2LjA1Mjg3IDcuNzMyMjJDNi4zNDU3MiA3LjQzOTM3IDYuODIwNTEgNy40Mzk0NiA3LjExMzQyIDcuNzMyMjJMOS4wODIxNyA5LjcwMDk3TDE2Ljg4NTkgMS44OTA0M1oiIGZpbGw9IiMyMkE0NzUiLz4NCjxwYXRoIGQ9Ik0xNy40MTcxIDcuNTcxMDlDMTcuODMxIDcuNTcxNDQgMTguMTY3IDcuOTA3MTYgMTguMTY3MSA4LjMyMTA5VjkuMDg4NjdMMTcuNDE3MSA5LjA4NzY5SDE2LjY2NzFWOC4zMjEwOUMxNi42NjcyIDcuOTA2OTQgMTcuMDAzIDcuNTcxMDkgMTcuNDE3MSA3LjU3MTA5WiIgZmlsbD0iIzIyQTQ3NSIvPg0KPC9zdmc+) no-repeat 8px center;padding:4px 4px 4px 30px}.doboard_task_widget-bottom-is-fixed-task-block{text-align:center}.doboard_task_widget-bottom-is-fixed-task{background:#f3f6f9;color:#1c7857;display:inline-block;border-radius:10px;padding:5px 8px;margin:0 auto}.doboard_task_widget-task_row-green{background:#f3f6f9}.doboard_task_widget-task_row-green .doboard_task_widget-description_container{border-bottom:1px solid #e5e5e5}.doboard_task_widget_return_to_all{display:flex;gap:8px;flex-direction:row;-moz-flex-direction:row;align-content:center;flex-wrap:wrap}.doboard_task_widget-task_title-last_update_time{font-family:Inter,serif;font-weight:400;font-style:normal;font-size:11px;leading-trim:NONE;line-height:100%}.doboard_task_widget-task_title_public_status_img{opacity:50%;margin-left:5px;scale:90%}.doboard_task_widget-description-textarea{resize:none}.doboard_task_widget-switch_row{display:flex;align-items:center;gap:12px;margin:16px 0;justify-content:space-between}.doboard_task_widget-switch-label{font-weight:600;font-size:16px;height:24px;align-content:center}.doboard_task_widget-switch{position:relative;display:inline-block;width:44px;height:24px;flex-shrink:0}.doboard_task_widget-switch input{opacity:0;width:0;height:0}.doboard_task_widget-slider{position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background-color:#ccc;border-radius:24px;transition:.2s}.doboard_task_widget-slider:before{position:absolute;content:"";height:20px;width:20px;left:2px;bottom:2px;background-color:#fff;border-radius:50%;transition:.2s}.doboard_task_widget-switch input:checked+.doboard_task_widget-slider{background-color:#65d4ac}.doboard_task_widget-switch input:checked+.doboard_task_widget-slider:before{transform:translateX(20px)}.doboard_task_widget-switch-img{width:24px;height:24px;flex-shrink:0}.doboard_task_widget-switch-center{display:flex;gap:2px;flex-direction:column;-moz-flex-direction:column;flex:1 1 auto;min-width:0}.doboard_task_widget-switch-desc{display:block;font-size:12px;color:#707a83;margin:0;line-height:1.2;max-width:180px;word-break:break-word}.doboard_task_widget-concrete_issue-day_content{display:flex;flex-direction:column;-moz-flex-direction:column}.doboard_task_widget-concrete_issue_day_content-month_day{text-align:center;font-weight:400;font-size:12px;line-height:100%;padding:8px;opacity:.75}.doboard_task_widget-concrete_issue_day_content-messages_wrapper{display:flex;flex-direction:column;-moz-flex-direction:column}.doboard_task_widget-comment_data_wrapper{display:flex;flex-direction:row;-moz-flex-direction:row;margin-bottom:15px;align-items:flex-end}.doboard_task_widget-comment_text_container{position:relative;width:calc(100% - 44px - 5px);height:auto;margin-left:5px;background:#f3f6f9;border-radius:16px}.doboard_task_widget-comment_text_container:after{content:"";position:absolute;bottom:0;left:-5px;width:13px;height:19px;background-image:url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAxMyAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTAuMTEyNTggMTkuMDMzNEM1LjI5NDg2IDE5LjgyMDEgMTAuNjEwNSAxNy45NzQxIDEyLjI3MTUgMTYuMTcxM0MxMi4yNzE1IDE2LjE3MTMgMTAuOTYyMyAtMi43ODEyNCA1LjA5NTU0IDAuMzQ5MDc5QzUuMDc0NCAxLjYxNDU0IDUuMDk1NTQgNS45OTQ5IDUuMDk1NTQgNi43NDA2OUM1LjA5NTU0IDE3LjA2NjIgLTAuODg0MDEyIDE4LjQ0MDEgMC4xMTI1OCAxOS4wMzM0WiIgZmlsbD0iI0YzRjZGOSIvPgo8L3N2Zz4K)}.doboard_task_widget-comment_data_owner .doboard_task_widget-comment_text_container{background:#ebfaf4}.doboard_task_widget-comment_data_owner .doboard_task_widget-comment_text_container:after{background-image:url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTMiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAxMyAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTAuMTEyNTggMTkuMDMzNEM1LjI5NDg2IDE5LjgyMDEgMTAuNjEwNSAxNy45NzQxIDEyLjI3MTUgMTYuMTcxM0MxMi4yNzE1IDE2LjE3MTMgMTAuOTYyMyAtMi43ODEyNCA1LjA5NTU0IDAuMzQ5MDc5QzUuMDc0NCAxLjYxNDU0IDUuMDk1NTQgNS45OTQ5IDUuMDk1NTQgNi43NDA2OUM1LjA5NTU0IDE3LjA2NjIgLTAuODg0MDEyIDE4LjQ0MDEgMC4xMTI1OCAxOS4wMzM0WiIgZmlsbD0iI2ViZmFmNCIvPgo8L3N2Zz4K)}.doboard_task_widget-comment_body,.doboard_task_widget-comment_time{position:relative;z-index:1}.doboard_task_widget-comment_body{padding:6px 8px;min-height:30px}.doboard_task_widget-comment_body strong{font-variation-settings:"wght" 700}.doboard_task_widget-comment_body blockquote{margin:0;border-left:3px solid #22a475}.doboard_task_widget-comment_body blockquote p{margin:0 10px}.doboard_task_widget-comment_body details .mce-accordion-body{padding-left:20px}.doboard_task_widget-comment_body details .mce-accordion-summary{background:url("data:image/svg+xml;charset=utf-8,%3Csvg transform='rotate(180 0 0)' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' style='enable-background:new 0 0 20 20' xml:space='preserve'%3E%3Cpath d='M10 13.3c-.2 0-.4-.1-.6-.2l-5-5c-.3-.3-.3-.9 0-1.2.3-.3.9-.3 1.2 0l4.4 4.4 4.4-4.4c.3-.3.9-.3 1.2 0 .3.3.3.9 0 1.2l-5 5c-.2.2-.4.2-.6.2z'/%3E%3C/svg%3E") no-repeat 0;padding-left:20px}.doboard_task_widget-comment_body .mce-accordion[open] .mce-accordion-summary{background:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' style='enable-background:new 0 0 20 20' xml:space='preserve'%3E%3Cpath d='M10 13.3c-.2 0-.4-.1-.6-.2l-5-5c-.3-.3-.3-.9 0-1.2.3-.3.9-.3 1.2 0l4.4 4.4 4.4-4.4c.3-.3.9-.3 1.2 0 .3.3.3.9 0 1.2l-5 5c-.2.2-.4.2-.6.2z'/%3E%3C/svg%3E") no-repeat 0}.doboard_task_widget-comment_body details .mce-accordion-summary::marker{content:""}.doboard_task_widget-comment_body pre{border:1px solid #d6dde3;border-left-width:8px;border-radius:4px;padding:13px 16px 14px 12px;white-space:pre-wrap}.doboard_task_widget-comment_time{font-weight:400;font-size:11px;opacity:.8;position:absolute;bottom:6px;right:6px}.doboard_task_widget-comment_body-img-strict{max-width:-webkit-fill-available;height:100px;margin-right:5px}.doboard_task_widget-send_message{border-top:1px solid #bbc7d1;position:sticky;background:#fff;bottom:0;z-index:4}.doboard_task_widget-send_message_elements_wrapper{display:flex;flex-direction:row;-moz-flex-direction:row;align-content:center;flex-wrap:nowrap;justify-content:space-between;align-items:end}.doboard_task_widget-send_message_elements_wrapper img{margin:0}.doboard_task_widget-send_message_input_wrapper{position:relative;display:inline-grid;align-items:center;justify-items:center;flex-grow:1;padding:0 6px}.doboard_task_widget-send_message_input_wrapper textarea{position:relative;width:100%;height:37px;border:none;outline:0;box-shadow:none;border-radius:24px;background:#f3f6f9;resize:none;margin-bottom:0!important;transition:height .2s ease-in-out;padding:8px;box-sizing:border-box}.doboard_task_widget-send_message_input_wrapper textarea.high{height:170px}.doboard_task_widget-send_message_input_wrapper textarea:focus{background:#f3f6f9;border-color:#007bff;outline:0}.doboard_task_widget-send_message_button{display:inline-grid;border:none;cursor:pointer;padding:0;width:100%;align-items:center;margin:20px 0 0 0}.doboard_task_widget-send_message_paperclip{display:inline-grid;border:none;background:0 0;cursor:pointer;padding:0;align-items:center;margin:0}.doboard_task_widget-send_message_button:hover,.doboard_task_widget-send_message_paperclip:hover rect{fill:#45a049}.doboard_task_widget-send_message_button:active,.doboard_task_widget-send_message_paperclip:active{transform:scale(.98)}.doboard_task_widget-spinner_wrapper_for_containers{display:flex;justify-content:center;align-items:center;min-height:60px;width:100%}.spotfix_doboard_task_widget_url{background-color:#d6dde3;padding:12px 16px;display:none}.doboard_task_widget-spinner_for_containers{width:40px;height:40px;border-radius:50%;background:conic-gradient(transparent,#1c7857);mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#fff 0);animation:spin 1s linear infinite}.doboard_task_widget-create_issue{padding:10px;position:relative}.doboard_task_widget-sending_spot-active{overflow:hidden!important}.doboard_task_widget-sending_spot{position:absolute;left:0;right:0;z-index:10;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:16px;background:rgba(255,255,255,.92);color:#40484f;font-size:16px}.doboard_task_widget__file-upload__wrapper{display:none;border:1px solid #bbc7d1;margin-top:14px;padding:0 10px 10px;border-radius:4px}.doboard_task_widget__file-upload__list-header{text-align:left;font-size:.9em;margin:5px 0;color:#444c529e}.doboard_task_widget__file-upload__file-input-button{display:none}.doboard_task_widget__file-upload__file-list{border:1px solid #ddd;border-radius:5px;padding:6px;max-height:200px;overflow-y:auto;background:#f3f6f9}.doboard_task_widget__file-upload__file-item{display:flex;justify-content:space-between;align-items:center;padding:4px;border-bottom:1px solid #bbc7d16b}.doboard_task_widget__file-upload__file-item:last-child{border-bottom:none}.doboard_task_widget__file-upload__file_info{display:inline-flex;align-items:center}.doboard_task_widget__file-upload__file-name{font-weight:700;font-size:.9em}.doboard_task_widget__file-upload__file-item-content{width:100%}.doboard_task_widget__file-upload__file_size{color:#666;font-size:.8em;margin-left:6px}.doboard_task_widget__file-upload__remove-btn{background:#22a475;color:#fff;border:none;border-radius:3px;cursor:pointer}.doboard_task_widget__file-upload__error{display:block;margin:7px 0 0;padding:7px;border-radius:4px;background:#fdd;border:1px solid #cf6868}.doboard_task_widget-show_button{position:fixed;background:#1c7857;color:#fff;padding:8px 12px;border-radius:4px;font-size:14px;z-index:10000;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3);transform:translate(-50%,-100%);margin-top:-8px;white-space:nowrap;border:none;font-family:inherit}@keyframes spin{to{transform:rotate(1turn)}}@media (max-width:480px){.doboard_task_widget{position:fixed;right:0;top:auto;bottom:0;margin:0 20px 20px;box-sizing:border-box;transform:translateZ(0);-moz-transform:translateZ(0);will-change:transform;max-height:90vh}.doboard_task_widget-header{padding:8px}.doboard_task_widget-issue-title{max-width:70px}.doboard_task_widget-container{width:100%;max-width:290px;min-width:290px;margin:0 auto;max-height:90vh}.doboard_task_widget-container-maximize{width:100%;max-width:290px;margin:0 auto;max-height:90vh}.doboard_task_widget-content{height:auto;max-height:100%;min-height:100%;scrollbar-width:none}.doboard_task_widget-content::-webkit-scrollbar{display:none}.doboard_task_widget-all_issues-container,.doboard_task_widget-concrete_issues-container{max-height:80vh}}@supports (-webkit-overflow-scrolling:touch){.doboard_task_widget{position:fixed}}.doboard_task_widget_tasks_list{background-color:#fff;position:sticky;bottom:0;height:38px;min-height:24px;display:flex;flex-direction:column-reverse;align-items:center;padding-bottom:8px}#doboard_task_widget-user_menu-logout_button{display:inline-flex;align-items:center}.doboard_task_widget-text_selection{position:relative;display:inline}.doboard_task_widget-see-task{cursor:pointer;text-decoration:underline}.doboard_task_widget-text_selection .doboard_task_widget-text_selection_tooltip{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);background:#fff;color:#000;padding:4px 8px 4px 6px;border-radius:4px;font-size:12px;white-space:nowrap;font-weight:500;z-index:9000;border:1px solid #bbc7d1;margin:0 0 8px;display:block;width:auto;height:auto;box-shadow:none;font-family:Arial,sans-serif;font-style:normal;font-variant:normal;line-height:1.3;letter-spacing:normal;word-spacing:normal;text-transform:none;text-decoration:none;text-align:left;text-indent:0;text-shadow:none;direction:ltr;cursor:default}.doboard_task_widget-text_selection .doboard_task_widget-text_selection_tooltip *{margin:0;padding:0;border:0;background:0 0;box-shadow:none;float:none;font:inherit;color:inherit;letter-spacing:inherit;word-spacing:inherit;text-transform:inherit;text-decoration:none;text-align:inherit;text-indent:0;text-shadow:none;white-space:inherit;width:auto;height:auto}.doboard_task_widget-text_selection .doboard_task_widget-text_selection_tooltip div{display:block}.doboard_task_widget-text_selection .doboard_task_widget-text_selection_tooltip .doboard_task_widget-see-task{cursor:pointer;text-decoration:underline}.doboard_task_widget-text_selection_tooltip::after{content:'';position:absolute;top:100%;left:50%;transform:translateX(-50%);border:5px solid transparent;border-top-color:#fff}.doboard_task_widget-text_selection_tooltip::before{content:'';position:absolute;top:100%;left:50%;transform:translateX(-50%);border:6px solid transparent;border-top-color:#bbc7d1;z-index:-1}.doboard_task_widget-text_selection_tooltip.doboard_task_widget-text_selection_tooltip--multiline{left:0;transform:none}.doboard_task_widget-text_selection_tooltip--multiline::after,.doboard_task_widget-text_selection_tooltip--multiline::before{left:12px}.doboard_task_widget-text_selection .doboard_task_widget-text_selection_tooltip .doboard_task_widget-text_selection_tooltip_icon{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB4PSIwcHgiIHk9IjBweCINCgkgdmlld0JveD0iMCAwIDEwMyAxMDAiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDEwMyAxMDA7IiB4bWw6c3BhY2U9InByZXNlcnZlIj4NCjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+DQoJLnN0MHtmaWxsLXJ1bGU6ZXZlbm9kZDtjbGlwLXJ1bGU6ZXZlbm9kZDtmaWxsOiMxNzcyNTA7fQ0KPC9zdHlsZT4NCjxwYXRoIGNsYXNzPSJzdDAiIGQ9Ik01MywwSDB2MTAwaDMwLjJINTNDMTE5LjYsMTAwLDExOS42LDAsNTMsMHogTTMwLjIsMTAwYy0xNi42LDAtMzAtMTMuNC0zMC0zMHMxMy40LTMwLDMwLTMwDQoJYzE2LjYsMCwzMCwxMy40LDMwLDMwUzQ2LjgsMTAwLDMwLjIsMTAweiIvPg0KPC9zdmc+DQo=);background-repeat:no-repeat;background-size:contain;flex-shrink:0;width:18px;height:18px;margin:3px 6px 3px 0}.doboard_task_widget-text_selection .doboard_task_widget-text_selection_tooltip .doboard_task_widget-text_selection_tooltip_element{display:flex;justify-content:flex-start;align-items:center}.doboard_task_widget-content .tox .tox-toolbar__group{padding:0 8px!important}.doboard_task_widget-spotfix-editor .tox-tinymce{border:none!important}.doboard_task_widget-content .tox-tinymce{border:1px solid #bbc7d1;border-radius:4px}.doboard_task_widget-content ol,.doboard_task_widget-content ul{margin:0 0 0 1em!important}.toggle{position:relative;display:inline-block;width:46px;min-width:46px;height:20px}.toggle input{opacity:0;width:0;height:0;position:absolute}.slider{position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background-color:#d6dde3;border-radius:24px;transition:.3s;height:14px;width:37px}.slider:before{content:"";position:absolute;height:20px;width:20px;top:-3px;left:-2px;background-color:#fff;border-radius:50%;transition:.3s;box-shadow:0 0 4px rgba(0,0,0,.21)}input:checked+.slider{background-color:#65d4AC80}input:checked+.slider:before{transform:translateX(20px);box-shadow:none;background-color:#65d4ac}.logout_button{font-weight:500;font-size:14px;color:#707a83;cursor:pointer}.doboard_task_widget-forgot_password,.doboard_task_widget-on_phantom_login_page,.doboard_task_widget-show_login_form{display:inline-block;cursor:pointer;color:#2f68b7;margin-bottom:0}.doboard_task_widget-forgot_password{margin-bottom:20px}.doboard_task_widget-login-is-invalid{color:red}.doboard_task_widget-forgot_password_form-menu,.doboard_task_widget-input-container-login-menu{margin:20px}.doboard_task_widget-bottom-eye-icon{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:20px;height:20px;background:#fff url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHg9IjBweCIgeT0iMHB4Ig0KCSB2aWV3Qm94PSIwIDAgMjAgMjAiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDIwIDIwOyIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+DQo8cGF0aCBkPSJNMTAsMTcuNGMtNi4yLDAtOS43LTYuOC05LjgtNy4xYy0wLjEtMC4yLTAuMS0wLjUsMC0wLjdDMC4zLDkuNCwzLjgsMi42LDEwLDIuNmM2LjIsMCw5LjcsNi44LDkuOCw3LjENCgljMC4xLDAuMiwwLjEsMC41LDAsMC43QzE5LjcsMTAuNiwxNi4yLDE3LjQsMTAsMTcuNHogTTEuNywxMGMwLjgsMS4zLDMuNyw1LjksOC4zLDUuOWM0LjYsMCw3LjYtNC42LDguMy01LjkNCgljLTAuOC0xLjMtMy43LTUuOS04LjMtNS45QzUuNCw0LjEsMi40LDguNywxLjcsMTB6IE0xMCwxMy4zYy0xLjgsMC0zLjMtMS41LTMuMy0zLjNTOC4yLDYuOCwxMCw2LjhzMy4zLDEuNSwzLjMsMy4zDQoJUzExLjgsMTMuMywxMCwxMy4zeiBNMTAsOC4zQzksOC4zLDguMyw5LDguMywxMFM5LDExLjgsMTAsMTEuOHMxLjgtMC44LDEuOC0xLjhTMTEsOC4zLDEwLDguM3oiLz4NCjwvc3ZnPg0K) no-repeat center center;background-size:16px 16px;cursor:pointer;border-radius:50%;transition:all .2s ease;z-index:10}.doboard_task_widget-bottom-eye-off-icon{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:20px;height:20px;background:#fff url(data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIGlkPSJMYXllcl8xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB4PSIwcHgiIHk9IjBweCINCgkgdmlld0JveD0iMCAwIDIwIDIwIiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCAyMCAyMDsiIHhtbDpzcGFjZT0icHJlc2VydmUiPg0KPHBhdGggY2xhc3M9InN0MCIgZD0iTTE2LjgsMTMuMmMwLjEsMC4xLDAuMywwLjIsMC41LDAuMmMwLDAsMCwwLDAsMGMwLjIsMCwwLjQtMC4xLDAuNS0wLjNjMC43LTAuOSwxLjQtMS44LDEuOS0yLjgNCgljMC4xLTAuMiwwLjEtMC41LDAtMC43Yy0wLjEtMC4zLTMuNi03LjEtOS44LTcuMWMwLDAsMCwwLDAsMGMtMC42LDAtMS4zLDAuMS0xLjksMC4yQzcuOCwyLjksNy42LDMuMSw3LjUsMy4zczAsMC41LDAuMiwwLjcNCglMMTYuOCwxMy4yeiBNMTAsNC4xYzQuNiwwLDcuNiw0LjYsOC4zLDUuOWMtMC4zLDAuNS0wLjYsMS0xLDEuNUw5LjksNC4xQzkuOSw0LjEsMTAsNC4xLDEwLDQuMXogTTE5LjcsMTguNmwtNC4yLTQuMkw1LjYsNC41DQoJYzAsMCwwLDAsMCwwTDEuNCwwLjNDMS4xLDAsMC42LDAsMC4zLDAuM1MwLDEuMSwwLjMsMS40TDMuOSw1QzIuNCw2LjMsMS4xLDcuOSwwLjIsOS42Yy0wLjEsMC4yLTAuMSwwLjUsMCwwLjcNCgljMC4xLDAuMywzLjYsNy4xLDkuOSw3LjFjMS43LDAsMy40LTAuNSw0LjktMS41bDMuOCwzLjhjMC4xLDAuMSwwLjMsMC4yLDAuNSwwLjJzMC40LTAuMSwwLjUtMC4yQzIwLDE5LjQsMjAsMTguOSwxOS43LDE4LjZ6DQoJIE04LjMsOS40bDIuMywyLjNjLTAuMiwwLjEtMC40LDAuMS0wLjYsMC4xYy0wLjIsMC0wLjUsMC0wLjctMC4xYy0wLjItMC4xLTAuNC0wLjItMC42LTAuNGMtMC4yLTAuMi0wLjMtMC40LTAuNC0wLjYNCgljLTAuMS0wLjItMC4xLTAuNS0wLjEtMC43QzguMiw5LjgsOC4yLDkuNiw4LjMsOS40eiBNMTAsMTUuOWMtNC42LDAtNy42LTQuNi04LjMtNS45YzAuOS0xLjUsMi0yLjgsMy4zLTMuOWwyLjIsMi4yDQoJQzcuMSw4LjQsNyw4LjYsNyw4LjdDNi44LDkuMSw2LjcsOS42LDYuNywxMGMwLDAuNCwwLjEsMC45LDAuMiwxLjNjMC4yLDAuNCwwLjQsMC44LDAuNywxLjFjMC4zLDAuMywwLjcsMC42LDEuMSwwLjcNCgljMC40LDAuMiwwLjgsMC4yLDEuMywwLjJjMC40LDAsMC45LTAuMSwxLjMtMC4zYzAuMi0wLjEsMC4zLTAuMiwwLjUtMC4zbDIuMSwyLjFDMTIuNiwxNS41LDExLjMsMTUuOSwxMCwxNS45eiIvPg0KPC9zdmc+DQo=) no-repeat center center;background-size:16px 16px;cursor:pointer;border-radius:50%;transition:all .2s ease;opacity:.5;z-index:10}.doboard_task_widget-input-container-textarea{position:relative}.doboard_task_widget-field-textarea-label{position:absolute;left:10px;top:10px;padding:0 5px;color:#666;background-color:#fff;transition:.2s ease all;pointer-events:none}.doboard_task_widget-input-container-textarea .doboard_task_widget-field~label{top:-10px;left:14px;font-size:10px;color:#252a2f}.doboard_task_widget-concrete_issue .tox-tinymce .tox-toolbar__group{display:inline-flex!important;width:100%!important;justify-content:space-evenly}.doboard_task_widget-task_title-text{margin-right:6px}.doboard_task_widget-commentsIndicator{width:22px;height:22px;border-radius:50%;color:#fff;font-weight:400;font-size:11px;display:inline-flex;justify-content:center;align-items:center}.doboard_task_widget-visibility-toggle{display:flex;justify-content:space-between;align-items:center;min-width:270px;max-width:420px;margin-top:4px;margin-bottom:16px}.doboard_task_widget-require_full_registration{padding:16px;background-color:#65d4ac;border-radius:8px;margin-bottom:12px}.doboard_task_widget-require_full_registration-title{color:#252a2f;font-weight:500}.doboard_task_widget-auth-inputs-container{display:block;margin-bottom:8px}.doboard_task_widget-auth-inputs-container-maximized{display:flex;justify-content:space-between}.doboard_task_widget-container-maximize .doboard_task_widget-auth-inputs-container{display:flex;justify-content:space-between}.doboard_task_widget-container-maximize .doboard_task_widget-auth-inputs-container .doboard_task_widget-input-container{flex-grow:1}.doboard_task_widget-container-maximize .doboard_task_widget-auth-inputs-container #doboard_task_widget-user_name{margin-right:24px}.doboard_task_widget-container-maximize .doboard_task_widget-auth-inputs-container #doboard_task_widget-user_password{margin-right:24px}.doboard_task_widget-auth-inputs-container-maximized .doboard_task_widget-input-container{flex-grow:1}.doboard_task_widget-container-maximize .doboard_task_widget-auth-inputs-container .doboard_task_widget-input-container{margin-bottom:0}.doboard_task_widget-input-container-phantom{display:flex;flex-direction:column}.doboard_task_widget-auth-inputs-container-maximized #doboard_task_widget-user_name{margin-right:24px}.doboard_task_widget-auth-inputs-container-maximized #doboard_task_widget-user_password{margin-left:24px}.hidden-container{visibility:hidden!important;width:0!important;flex-grow:0!important;margin:0!important}.task-link{overflow-wrap:break-word}.doboard_task_widget-task_menu-item-viewers{display:flex;align-items:center;padding:0 16px;flex-direction:column;height:fit-content;padding-top:8px;max-height:200px;overflow:auto}#spotfix_widget-task-menu_name{color:#252a2f;font-size:16px;font-weight:500;display:inline-flex}#spotfix_widget-task-menu_users{font-size:12px;font-weight:400;color:#707a83}.spotfix_widget-task-menu_user{width:100%;display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.spotfix_widget-task-menu_user img{height:24px;width:24px;border-radius:50%;margin-right:12px}.spotfix_widget-task-menu_user>:first-child{font-weight:400;font-size:14px;color:#000;display:inline-flex;align-items:center}.spotfix_widget-task-menu_user>:last-child{color:#40484f;font-size:12px;font-weight:400}.doboard_task_widget-comment_attachments{padding:8px 8px 30px 8px;display:flex;flex-direction:column;flex-wrap:nowrap;overflow-x:auto;gap:6px;scrollbar-width:thin;scrollbar-color:#bbc7d1 transparent;margin-bottom:2px}.doboard_task_widget-comment_attachments::-webkit-scrollbar{height:4px}.doboard_task_widget-comment_attachments::-webkit-scrollbar-track{background:0 0}.doboard_task_widget-comment_attachments::-webkit-scrollbar-thumb{background-color:#bbc7d1;border-radius:2px}.doboard_task_widget-attachment_item{display:flex}.doboard_task_widget-attachment_url{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;background:rgba(255,255,255,.8);border-radius:4px;text-decoration:none;color:#40484f!important;font-size:11px;transition:background-color .2s ease;border:1px solid #bbc7d1;flex-shrink:0;white-space:nowrap}.doboard_task_widget-attachment_item:hover{background:#fff;text-decoration:none}.doboard_task_widget-attachment_icon{display:flex;align-items:center;justify-content:center;flex-shrink:0;width:12px;height:12px}.doboard_task_widget-attachment_filename{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#40484f}.doboard_task_widget-attachment_item.image-attachment{cursor:pointer}.doboard_task_widget-attachment_item:not(.image-attachment){cursor:pointer}.doboard_task_widget-attachment_item.image-attachment img{width:64px;height:64px;object-fit:cover;border-radius:4px;border:1px solid #bbc7d1;transition:transform .2s ease,box-shadow .2s ease}.doboard_task_widget-attachment_item.image-attachment:hover img{transform:scale(1.1);box-shadow:0 2px 8px rgba(0,0,0,.15)}.doboard_task_widget-lightbox{position:fixed;top:0;left:0;width:100%;height:100%;z-index:99999;display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .3s ease,visibility .3s ease}.doboard_task_widget-lightbox.active{opacity:1;visibility:visible}.doboard_task_widget-lightbox-overlay{position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.85);cursor:pointer}.doboard_task_widget-lightbox-content{position:relative;max-width:90vw;max-height:90vh;z-index:1}.doboard_task_widget-lightbox-image{max-width:90vw;max-height:90vh;object-fit:contain;border-radius:4px;box-shadow:0 4px 20px rgba(0,0,0,.5)}.doboard_task_widget-lightbox-close{position:absolute;top:20px;right:20px;width:40px;height:40px;background:rgba(255,255,255,.8);border:none;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s ease;z-index:2}.doboard_task_widget-lightbox-close:hover{background:rgba(255,255,255,.6)}.doboard_task_widget-lightbox-close img{width:24px;height:24px}.doboard_task_widget-finished_tasks_header{display:flex;justify-content:space-between;align-items:center;padding:16px 15px;cursor:pointer;background-color:#f3f6f9;transform:scaleY(1.1)}.doboard_task_widget-finished_tasks_header:hover{background-color:#f3f6f9}.doboard_task_widget-finished_tasks_title{font-weight:500;font-size:14px;color:#252a2f}.doboard_task_widget-finished_tasks_chevron{display:flex;align-items:center;justify-content:center;transition:transform .3s ease}.doboard_task_widget-finished_tasks_header.expanded .doboard_task_widget-finished_tasks_chevron{transform:rotate(180deg)}.doboard_task_widget-finished_tasks_container{background:#f3f6f9;max-height:0;overflow:hidden;transition:max-height .3s ease-out}.doboard_task_widget-finished_tasks_container.expanded{max-height:max-content;transition:max-height .5s ease-in;padding-bottom:4px}#spotfix_doboard_task_widget_url{display:flex;justify-content:center}#spotfix_doboard_task_widget_url span{color:#707a83;font-weight:400;font-size:12px}#spotfix_widget_task_send_message_container span{color:#40484f;font-weight:400;font-size:16px;display:inline-flex;justify-content:center;align-items:center;padding:0 32px 0 32px;text-align:center}.spotfix-draganddrop-trigger{position:absolute;left:-8px;transform:translateX(-50%);width:16px;height:32px;background-color:rgba(255,255,255,.9);border-bottom-left-radius:4px;border-top-left-radius:4px;display:flex;align-items:center;justify-content:center;cursor:grab;opacity:0;transition:opacity .2s ease;z-index:1000}.spotfix-draganddrop-trigger-left{position:absolute;right:-24px;transform:translateX(-50%);width:16px;height:32px;background-color:rgba(255,255,255,.9);border-bottom-right-radius:4px;border-top-right-radius:4px;display:flex;align-items:center;justify-content:center;cursor:grab;opacity:0;transition:opacity .2s ease;z-index:1000}.spotfix-draganddrop-trigger img{width:fit-content;height:fit-content}.spotfix-draganddrop-trigger-left img{width:fit-content;height:fit-content}.doboard_task_widget-user_menu-item button{cursor:pointer;background:0 0;text-transform:none;margin:0;padding:0;color:#707a83;text-decoration:underline}.doboard_task_widget-user_menu-item button:hover{color:#000;text-decoration:none}.doboard_task_widget-issues_list_empty button{cursor:pointer;background:0 0;text-transform:none;margin:0;padding:0;color:#2f68b7;text-decoration:underline}@media (max-width:480px){.left_mobile{right:unset!important;left:-20px}.left_mobile .doboard_task_widget-wrap{right:-30px!important}.left_mobile .wrap_review{right:-130px!important}}.left_mobile .doboard_task_widget-wrap{right:-50px}.doboard_task_widget-comment_time a{text-decoration:none;color:inherit}.doboard_task_widget-comment_time a:hover{text-decoration:none;color:#000}.doboard_task_widget-logged-user-name img{margin-right:8px;width:28px;height:28px;border-radius:50%}#openUserMenuButton img{width:22px;height:22px;border-radius:50%}.doboard_task_widget-lightbox-text{display:none;align-items:center;justify-content:center;position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:999999}.doboard_task_widget-lightbox-text.active{display:flex}.doboard_task_widget-lightbox-text-overlay{position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.7);cursor:pointer}.doboard_task_widget-lightbox-text-wrapper{position:relative;width:80vw;height:85vh;max-width:1200px;z-index:10001}.doboard_task_widget-lightbox-text-close{position:absolute;top:-55px;right:-55px;cursor:pointer;border:none;background:rgba(255,255,255,.5);border-radius:50%;padding:6px;display:flex;align-items:center;justify-content:center;transition:background-color .2s ease}.doboard_task_widget-lightbox-text-close:hover{background:rgba(255,255,255,.8)}.doboard_task_widget-lightbox-text-close img{width:20px;height:20px}.doboard_task_widget-lightbox-text-content{width:100%;height:100%;background:#fff;border-radius:8px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.3)}.doboard_task_widget-lightbox-text-header{padding:10px 16px;background:#f8f9fa;border-bottom:1px solid #e0e0e0;font-family:sans-serif;font-size:13px;color:#555;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.doboard_task_widget-lightbox-text-editor{flex-grow:1;width:100%;position:relative}.spotfix-tinymce-wrapper iframe.spotfix-tinymce-iframe{display:block!important;width:100%!important;max-width:none!important;min-width:0!important;margin:0!important;top:auto!important;right:auto!important;bottom:auto!important;left:auto!important;box-sizing:border-box!important}.doboard_task_widget-tech_data{display:none;margin:-8px 0 16px;color:#40484f;font-size:14px;line-height:20px}.doboard_task_widget-tech_data-main{display:flex;align-items:center;gap:4px}.doboard_task_widget-tech_data-option{display:inline-flex;align-items:center;gap:8px;margin:0;padding:0;color:#40484f;font-size:14px;line-height:20px;font-weight:400;cursor:pointer;user-select:none}.doboard_task_widget-tech_data-option input[type=checkbox]{-webkit-appearance:none!important;-moz-appearance:none!important;appearance:none!important;position:relative!important;display:inline-block!important;box-sizing:border-box!important;width:16px!important;height:16px!important;min-width:16px!important;min-height:16px!important;max-width:16px!important;max-height:16px!important;margin:0!important;padding:0!important;flex-shrink:0!important;border:1px solid #bbc7d1!important;border-radius:3px!important;background-color:#fff!important;background-image:none!important;box-shadow:none!important;outline:0!important;opacity:1!important;visibility:visible!important;float:none!important;transform:none!important;vertical-align:middle!important;cursor:pointer!important}.doboard_task_widget-tech_data-option input[type=checkbox]::after,.doboard_task_widget-tech_data-option input[type=checkbox]::before{content:none!important;display:none!important}.doboard_task_widget-tech_data-option input[type=checkbox]:checked{border-color:#22a475!important;background-color:#22a475!important;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.2l2.6 2.6L12 5.4' fill='none' stroke='%23FFFFFF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")!important;background-repeat:no-repeat!important;background-position:center!important;background-size:14px 14px!important}.doboard_task_widget-tech_data-option input[type=checkbox]:focus-visible{box-shadow:0 0 0 2px rgba(34,164,117,.3)!important}.doboard_task_widget-tech_data-option input[type=checkbox]:disabled,.doboard_task_widget-tech_data-option input[type=checkbox]:disabled+span{cursor:default!important;opacity:.5!important}.doboard_task_widget-tech_data-chevron,.doboard_task_widget-tech_data-chevron:active,.doboard_task_widget-tech_data-chevron:focus,.doboard_task_widget-tech_data-chevron:hover{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;margin:0;padding:0;border:none;border-radius:4px;background:0 0;box-shadow:none;outline:0;cursor:pointer}.doboard_task_widget-tech_data-chevron{transition:transform .15s ease}.doboard_task_widget-tech_data-chevron:hover{transform:scale(1.15)}.doboard_task_widget-tech_data-chevron:hover::before{border-color:#000}.doboard_task_widget-tech_data-chevron:focus-visible{outline:2px solid #22a475;outline-offset:1px}.doboard_task_widget-tech_data-chevron::before{content:'';width:6px;height:6px;margin-top:-3px;border-right:1.5px solid #40484f;border-bottom:1.5px solid #40484f;transform:rotate(45deg);transition:transform .2s ease,margin .2s ease}.doboard_task_widget-tech_data.expanded .doboard_task_widget-tech_data-chevron::before{margin-top:3px;transform:rotate(-135deg)}.doboard_task_widget-tech_data-options{display:none;flex-direction:column;gap:6px;padding:6px 0 6px 24px}.doboard_task_widget-tech_data-options .doboard_task_widget-tech_data-option{font-size:13px;line-height:18px}.doboard_task_widget-tech_data.expanded .doboard_task_widget-tech_data-options{display:flex}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__file-item-content{flex:1 1 auto;min-width:0}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__file_info{display:flex;min-width:0;max-width:100%}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__file-name{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__file_size{flex-shrink:0;white-space:nowrap}.doboard_task_widget__file-upload__thumb{width:24px;height:24px;margin-right:8px;flex-shrink:0;object-fit:cover;border:1px solid #bbc7d16b;border-radius:3px;cursor:pointer}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__edit-btn,.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__remove-btn{flex-shrink:0;width:28px;height:28px;margin:0;padding:0;border-radius:3px;font-size:15px;line-height:1;box-shadow:none;cursor:pointer}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__edit-btn{margin-right:4px;background:#fff;color:#22a475;border:1px solid #22a475}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__edit-btn:focus,.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__edit-btn:hover{background:#e9f6f1;color:#22a475}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__remove-btn{background:#22a475;color:#fff;border:none}.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__remove-btn:focus,.doboard_task_widget__file-upload__file-item .doboard_task_widget__file-upload__remove-btn:hover{background:#1d8f66;color:#fff}.spotfix-image-editor{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:rgba(17,24,39,.92);font-family:'SpotFix Inter',Inter,sans-serif;font-size:14px;line-height:1.4;color:#fff;user-select:none;-webkit-user-select:none;outline:0;box-sizing:border-box}.spotfix-image-editor *,.spotfix-image-editor ::after,.spotfix-image-editor ::before{box-sizing:border-box}.spotfix-image-editor__toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;padding:10px 16px;background:#1f2937;border-bottom:1px solid #374151}.spotfix-image-editor__group{display:flex;align-items:center;gap:6px}.spotfix-image-editor__actions{margin-left:auto}.spotfix-image-editor__btn{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:34px;margin:0;padding:0 10px;background:0 0;color:#e5e7eb;border:1px solid #4b5563;border-radius:6px;font:inherit;font-weight:600;text-transform:none;box-shadow:none;cursor:pointer}.spotfix-image-editor__btn:hover:not(:disabled){background:#374151}.spotfix-image-editor__btn:disabled{opacity:.4;cursor:default}.spotfix-image-editor__btn svg{display:block;pointer-events:none}.spotfix-image-editor__btn--active{background:#22a475;border-color:#22a475;color:#fff}.spotfix-image-editor__btn--active:hover:not(:disabled){background:#1d8f66}.spotfix-image-editor__btn-primary{background:#22a475;border-color:#22a475;color:#fff}.spotfix-image-editor__btn-primary:hover:not(:disabled){background:#1d8f66}.spotfix-image-editor__color{width:24px;height:24px;margin:0;padding:0;border:2px solid #4b5563;border-radius:50%;box-shadow:none;cursor:pointer}.spotfix-image-editor__color--active{border-color:#fff;box-shadow:0 0 0 2px #22a475}.spotfix-image-editor__stage{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:16px;overflow:hidden}.spotfix-image-editor__canvas{display:block;max-width:100%;max-height:100%;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.5);touch-action:none}.spotfix-image-editor__text-input{position:absolute;min-width:160px;margin:0;padding:2px 4px;background:rgba(255,255,255,.15);border:1px dashed #fff;border-radius:3px;outline:0;font-family:'SpotFix Inter',Inter,Arial,sans-serif;font-weight:700;line-height:1.2;user-select:text;-webkit-user-select:text}.spotfix-screenshot-notice{position:fixed;left:50%;bottom:30px;z-index:2147483000;box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:flex-start;gap:10px 12px;width:max-content;max-width:min(440px,calc(100vw - 32px));padding:12px 12px 12px 16px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.15);font-family:'SpotFix Inter',Inter,sans-serif;font-size:14px;font-weight:400;line-height:1.4;text-align:left;color:#fff;opacity:0;transform:translateX(-50%);transition:opacity .3s ease,bottom .3s ease}.spotfix-screenshot-notice--visible{bottom:40px;opacity:1}.spotfix-screenshot-notice--error{background:#ff4d4f}.spotfix-screenshot-notice__text{flex:1 1 0;min-width:0;padding-top:2px}.spotfix-screenshot-notice__close{flex:none;width:24px;height:24px;margin:0;padding:0;border:none;border-radius:4px;background:0 0;color:inherit;font:inherit;font-size:20px;line-height:24px;cursor:pointer;opacity:.85}.spotfix-screenshot-notice__close:hover{background:rgba(255,255,255,.2);opacity:1}.spotfix-screenshot-notice__actions{flex:1 0 100%;display:flex;justify-content:flex-end;gap:8px}.spotfix-screenshot-notice__btn{margin:0;padding:6px 12px;border:1px solid rgba(255,255,255,.7);border-radius:6px;background:0 0;color:#fff;font:inherit;font-weight:500;line-height:1.4;cursor:pointer}.spotfix-screenshot-notice__btn:hover{background:rgba(255,255,255,.15)}.spotfix-screenshot-notice__btn--primary{border-color:#fff;background:#fff;color:#1f2937}.spotfix-screenshot-notice__btn--primary:hover{background:#f3f4f6}`;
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
                data.ct_bot_detector_event_token = botDetectorData?.value;
            }
        } catch (error) {
            data.ct_bot_detector_event_token = '';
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

// GitHub API is rate-limited, so a received release version is requested once per page load.
// A failed request is not cached: it may be retried, but not more often than once a minute.
const SPOTFIX_RELEASE_VERSION_RETRY_DELAY = 60 * 1000;
let spotfixReleaseVersionPromise = null;
let spotfixReleaseVersionFailedAt = 0;

const getReleaseVersion = () => {
    if (spotfixReleaseVersionPromise) {
        return spotfixReleaseVersionPromise;
    }
    if (Date.now() - spotfixReleaseVersionFailedAt < SPOTFIX_RELEASE_VERSION_RETRY_DELAY) {
        return Promise.resolve(null);
    }
    spotfixReleaseVersionPromise = requestReleaseVersion().then((version) => {
        if (!version) {
            spotfixReleaseVersionPromise = null;
            spotfixReleaseVersionFailedAt = Date.now();
        }
        return version;
    });
    return spotfixReleaseVersionPromise;
};

const requestReleaseVersion = async () => {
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

const SPOTFIX_VERSION = "1.1.73";
const SPOTFIX_MIN_DESCRIPTION_LENGTH = 1;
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
const SPOTFIX_TECH_SECTION_TITLE_STYLE =
    'font-weight: 600; font-size: 13px; display: inline-block; margin-bottom: 6px;';

const SPOTFIX_TECH_DATA_TITLE = 'Technical data';
const SPOTFIX_SPOT_SIGN_TEXT = 'The spot has been posted at the following URL';

function spotfixTechIsHidden(node, root) {
    for (let el = node; el && el !== root; el = el.parentNode) {
        if (el.nodeType === Node.ELEMENT_NODE && el.style && el.style.display === 'none') return true;
    }
    return false;
}

/**
 * Hide technical data in a comment visually: the comment text stays as is,
 * the "Technical data" block (title and everything after it, up to the spot sign) is wrapped
 * into an invisible span. Covers comments sent before technical data was hidden on creation.
 * @param {string} html
 * @return {string}
 */
function spotfixHideTechDataInHtml(html) {
    if (!html || html.indexOf(SPOTFIX_TECH_DATA_TITLE) === -1) return html;
    const template = document.createElement('template');
    template.innerHTML = html;
    const root = template.content;
    const title = [...root.querySelectorAll('b, strong, span')].find((el) =>
        el.textContent.trim() === SPOTFIX_TECH_DATA_TITLE && !spotfixTechIsHidden(el, root));
    if (!title) return html;

    const isSign = (node) => node.nodeType === Node.ELEMENT_NODE &&
        node.textContent.indexOf(SPOTFIX_SPOT_SIGN_TEXT) !== -1;
    let start = title;
    while (start.previousSibling && start.previousSibling.nodeName === 'BR') {
        start = start.previousSibling;
    }
    const wrapper = document.createElement('span');
    wrapper.style.display = 'none';
    start.parentNode.insertBefore(wrapper, start);
    while (wrapper.nextSibling && !isSign(wrapper.nextSibling)) {
        wrapper.appendChild(wrapper.nextSibling);
    }

    // Serialize from the inert template: nodes never enter the live document here
    return template.innerHTML;
}

/**
 * Whether a comment has nothing to show once technical data is hidden
 * @param {string} html
 * @return {boolean}
 */
function spotfixIsOnlyHiddenContent(html) {
    // An inert template: images and handlers in the comment are not loaded or run here
    const template = document.createElement('template');
    template.innerHTML = html || '';
    const container = template.content;
    container.querySelectorAll('[style]').forEach((el) => {
        if (el.style.display === 'none') el.remove();
    });
    return container.textContent.trim() === '' && !container.querySelector('img');
}

function spotfixFormatTechData(data) {
    if (!data) return '';
    const now = data.collectedAt || Date.now();
    const esc = spotfixTechEscape;
    const title = (text) => `<span style="${SPOTFIX_TECH_TITLE_STYLE}">${esc(text)}</span>`;
    const section = (heading, lines) => `<span style="${SPOTFIX_TECH_MONO_STYLE}">` +
        `<span style="${SPOTFIX_TECH_SECTION_TITLE_STYLE}">${esc(heading)}</span><br>` +
        `${lines.map(esc).join('<br>')}</span>`;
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

const SPOTFIX_EMPTY_DESCRIPTION_ERROR = 'Please describe the issue.';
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
    // Technical data is sent as is; the widget hides it when showing comments (spotfixHideTechDataInHtml)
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
        .then(async (response) => {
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
                // Registration v2 response may not contain email: use the one from the registration form
                setSpotfixEmail(response.email || userEmail);
                spotfixStorage.setItem('spotfix_accounts', JSON.stringify(response.accounts || []));
                checkLogInOutButtonsVisible();
                spotfixStorage.setItem('spotfix_widget_is_closed', '0');
                // The local DB is keyed by session: open it for the new session before using it
                await spotfixIndexedDB.init();
                wsSpotfix.connect();
                wsSpotfix.subscribe();
                userUpdate(projectToken, accountId);
                // Load the new user into the local DB so the widget shows them as logged in, not as Guest
                try {
                    await getUserDoboard(response.sessionId, projectToken, accountId, response.userId);
                } catch (error) {
                    console.error('SpotFix: Failed to load the registered user:', error);
                }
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

// Pending user_get request of the current user, shared by everyone who needs it at the same time
let spotfixCurrentUserRequest = null;
// When the current user was last received from user_get
let spotfixCurrentUserReceivedAt = 0;
// Cached user data younger than this is not re-requested in the background
const SPOTFIX_CURRENT_USER_FRESH_TIME = 10 * 1000;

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
                this.showSendingSpotOverlay();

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
                    this.hideSendingSpotOverlay();
                    submitButton.style.cursor = 'pointer';
                    this.updateCreateTaskSubmitState(this.getCreateTaskDescription(taskDescription));
                }
            });
        }
    }

    showSendingSpotOverlay() {
        const content = document.querySelector('.doboard_task_widget-create_issue');
        if (!content || content.querySelector('.doboard_task_widget-sending_spot')) {
            return;
        }
        const overlay = document.createElement('div');
        overlay.className = 'doboard_task_widget-sending_spot';
        overlay.style.top = content.scrollTop + 'px';
        overlay.style.height = content.clientHeight + 'px';
        overlay.innerHTML = '<div class="doboard_task_widget-spinner_for_containers"></div>' +
            '<span>Sending your spot...</span>';
        content.classList.add('doboard_task_widget-sending_spot-active');
        content.appendChild(overlay);
    }

    hideSendingSpotOverlay() {
        const content = document.querySelector('.doboard_task_widget-create_issue');
        if (!content) {
            return;
        }
        content.querySelector('.doboard_task_widget-sending_spot')?.remove();
        content.classList.remove('doboard_task_widget-sending_spot-active');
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
                    await this.setUserMenuData();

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
                        // The user is logged in right after registration
                        this.setUserMenuData();

                        // Send the spot that was filled in during registration
                        const taskTitle = document.getElementById('doboard_task_widget-title')?.value;
                        const taskDescription = this.getCreateTaskDescription(
                            document.getElementById('doboard_task_widget-description')?.value || this.descriptionText);
                        const submitButton = document.getElementById('doboard_task_widget-submit_button');
                        if (taskTitle && submitButton && this.updateCreateTaskSubmitState(taskDescription)) {
                            registerOnlyButton.classList.add('doboard_task_widget-hidden');
                            submitButton.click();
                        } else {
                            // Nothing to send yet: redraw the form for the logged-in user
                            await this.createWidgetElement('create_issue');
                        }
                    }
                } catch (error) {
                    this.registrationShowMessage(error.message, 'error');
                }

                registerOnlyButton.disabled = false;
                registerOnlyButton.innerText = 'Sign up & Send';
            });
        }
    }

    /**
     * Create widget element
     * @return {HTMLElement} widget element
     */
    async createWidgetElement(type, nonRequesting = false, showOnlyCurrentPage = false, cancellable = false) {
        // The widget on the screen: re-rendered when the page address changes (see spotFixWatchPageChange)
        spotFixActiveWidget = this;
        // Every render (closing the widget too) is counted. A cancellable render (the refresh after the page address
        // has changed, see spotFixRefreshForPage) is dropped after its requests only if a newer render has started
        // meanwhile: it must not undo what the user has done while it was waiting. The newer render then fills
        // the widget, so a dropped render never leaves it half-built.
        this.renderGeneration = (this.renderGeneration || 0) + 1;
        const renderGeneration = this.renderGeneration;
        const isStaleRender = () => cancellable &&
            (renderGeneration !== this.renderGeneration || spotFixActiveWidget !== this);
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
                let user = usersList.find((item) => +item?.user_id === +userId);
                // Right after login/registration the per-session DB is still empty: fetch the user
                if (!user && !nonRequesting && spotfixStorage.getItem('spotfix_session_id')) {
                    try {
                        user = await this.requestCurrentUser();
                    } catch (error) {
                        console.warn('SpotFix: failed to load current user:', error?.message);
                    }
                }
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
                if (isStaleRender()) {
                    return widgetContainer;
                }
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
            // Show the cached user right away; fresh data from the server re-renders the menu later
            const userMenuUserId = spotfixStorage.getItem('spotfix_user_id');
            if (userMenuUserId && spotfixStorage.getItem('spotfix_session_id')) {
                const cachedUsers = await spotfixIndexedDB.getAll(SPOTFIX_TABLE_USERS);
                const cachedUser = cachedUsers.find((item) => +item?.user_id === +userMenuUserId);
                if (cachedUser) {
                    templateVariables.userName = cachedUser.name || 'Guest';
                    templateVariables.email = cachedUser.email || templateVariables.email;
                    if (cachedUser?.avatar?.s) templateVariables.avatar = cachedUser.avatar.s;
                } else if (!nonRequesting) {
                    // The user is being loaded from user_get: do not flash "Guest" until it comes
                    templateVariables.userName = '';
                }
            }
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
                        return spotFixIsCurrentPageUrl(meta.pageURL);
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

                // The automatic screenshot blocks the page while it renders, so it starts after the editor is loaded
                // The form may be closed or replaced while the editor loads: then no screenshot is taken.
                const autoScreenshotUploader = this?.fileUploader;
                const isFormActive = () => !this?.nonRequesting && this?.fileUploader === autoScreenshotUploader &&
                    typeof autoScreenshotUploader?.isAttached === 'function' && autoScreenshotUploader.isAttached();
                const makeAutoScreenshot = () => {
                    if (!isFormActive()) {
                        return;
                    }
                    setTimeout(() => {
                        if (!isFormActive()) {
                            return;
                        }
                        autoScreenshotUploader.makeScreenshot(false).catch((screenshotError) => {
                            console.error('SpotFix: Failed to capture automatic screenshot on open:', screenshotError);
                        });
                    }, 300);
                };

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
                    }).then(makeAutoScreenshot);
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
            const isCacheValid = this.htmlCacheTimestamp && (nowAI - this.htmlCacheTimestamp < 60000) &&
                isSessionStateValidAI && this.cachedPageUrl === spotFixNormalizePageUrl(window.location.href);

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

                        // The previous highlights are removed first: the same spot must not be wrapped twice
                        spotFixRemoveHighlights();
                        if (finishedContainer.classList.contains('expanded')) {
                            spotFixHighlightElements(this.cachedSpotsToBeHighlighted, this);
                        } else {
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
            if (isStaleRender()) {
                return widgetContainer;
            }
            let activeTasks = [];
            let finishedTasks = [];

            this.allTasksData = allTasksData;

            const tasks = this.allTasksData?.length ? this.allTasksData.filter(item => item.task_type !== 'PRIVATE') : [];
            tasksFullDetails = await getTasksFullDetails(this.params, tasks, this.currentActiveTaskId, this.nonRequesting);
            if (isStaleRender()) {
                return widgetContainer;
            }

            let spotsToBeHighlighted = [];
            if (tasks.length > 0) {
                const getTime = (value) => {
                    const time = new Date(value).getTime();
                    return isNaN(time) ? 0 : time;
                };
                const getCreatedTime = (task) => task.taskCreated ? getTime(task.taskCreated) : Infinity;
                const byCreatedDesc = (a, b) => {
                    const aTime = getCreatedTime(a);
                    const bTime = getCreatedTime(b);
                    if (aTime !== bTime) return aTime < bTime ? 1 : -1;
                    return (+b.taskId || 0) - (+a.taskId || 0);
                };
                const sortedTasks = tasks.sort((a, b) => {
                    const aIsHere = spotFixIsCurrentPageUrl(JSON.parse(a.taskMeta)?.pageURL) ? 1 : 0;
                    const bIsHere = spotFixIsCurrentPageUrl(JSON.parse(b.taskMeta)?.pageURL) ? 1 : 0;
                    return (bIsHere - aIsHere) || byCreatedDesc(a, b);
                });

                activeTasks = sortedTasks.filter(task => task.taskStatus !== 'DONE');
                finishedTasks = sortedTasks
                    .filter(task => task.taskStatus === 'DONE')
                    .sort((a, b) => getTime(b.taskLastUpdate) - getTime(a.taskLastUpdate));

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

                    if (spotFixIsCurrentPageUrl(currentPageURL)) {
                        issuesQuantityOnPage++;
                        taskNodePath = taskData ? taskData.nodePath : '';
                    }

                    if (!showOnlyCurrentPage || spotFixIsCurrentPageUrl(currentPageURL)) {
                        const taskFullDetails = getTaskFullDetails(tasksFullDetails, taskId);
                        const avatarData = getAvatarData(taskFullDetails);
                        const hasUpdates = !!(notifications?.find(item => +item?.task_id === elTask?.taskId));
                        const isDone = elTask.taskStatus === 'DONE';
                        const meta = JSON.parse(elTask.taskMeta);
                        // Lost when the spot itself is not found, even if its path points to some element
                        const isNoRelevant = spotFixIsSpotLost(meta);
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

                            // The previous highlights are removed first: the same spot must not be wrapped twice
                            spotFixRemoveHighlights();
                            if (finishedContainer.classList.contains('expanded')) {
                                spotFixHighlightElements(spotsToBeHighlighted, this);
                            } else {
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
                // The previous highlights are removed first: the same spot must not be wrapped twice
                spotFixRemoveHighlights();
                if (finishedSpotsListHeader?.classList?.contains('expanded')) {
                    spotFixHighlightElements(spotsToBeHighlighted, this);
                } else {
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
                // The list depends on the page (spots of this page first, counters, "No longer relevant")
                this.cachedPageUrl = spotFixNormalizePageUrl(window.location.href);
            }

            this.bindIssuesClick();
            hideContainersSpinner(false);
            break;
        case 'user_menu':

            setToggleStatus(this);

            // The user is taken from the local DB. If it is not there yet, wait for user_get;
            // otherwise render the cached data now and refresh it from user_get in the background.
            let user = await getUserDetails(this.params, true);
            const userIsCached = !!user?.user_id;
            const canRequestUser = !this.nonRequesting &&
                !!spotfixStorage.getItem('spotfix_session_id') &&
                !!spotfixStorage.getItem('spotfix_user_id');
            if (!userIsCached && canRequestUser) {
                try {
                    user = await this.requestCurrentUser();
                } catch (error) {
                    console.warn('SpotFix: failed to load current user:', error?.message);
                }
            }
            if (!this.nonRequesting) this.refreshReleaseVersionInBackground();
            if (this.socket_type_name !== 'user_menu') {
                return widgetContainer;
            }
            let userMenuSpotfixVersion = '';
            const userMenuVersion = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            userMenuSpotfixVersion = userMenuVersion ? `Spotfix version ${userMenuVersion}.` : '';

            templateVariables.spotfixVersion = userMenuSpotfixVersion || '';

            if(user){
                templateVariables.userName = user.name || templateVariables.userName || 'Guest';
                templateVariables.email = user.email || templateVariables.email || getSpotfixEmail() || '';
                if(user?.avatar?.s) templateVariables.avatar = user?.avatar?.s;
            }
            // The name could be left empty while user_get was loading; if it failed, show Guest
            if (!templateVariables.userName) templateVariables.userName = 'Guest';

            widgetContainer.innerHTML = this.loadTemplate('user_menu', templateVariables);

            if (userIsCached && canRequestUser) this.refreshUserMenuUserInBackground();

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

            if (!this.nonRequesting) this.refreshReleaseVersionInBackground();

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
            <span><img alt="" src="${this.escapeHtml(String(user?.avatar?.s || templateVariables.avatar))}" />${this.escapeHtml(spotfixHtmlToText(user.name || 'Anonymous'))}</span><span>${this.escapeHtml(spotfixHtmlToText(user?.position || ''))}</span>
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
                if (isStaleRender()) {
                    return widgetContainer;
                }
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
            // The cached view depends on the page ("content lost" message, the spot link)
            const isConcreteCacheValid = taskCache && (nowCI - taskCache.timestamp < 15000) && !this.nonRequesting &&
                isSessionStateValid && taskCache.pageUrl === spotFixNormalizePageUrl(window.location.href);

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
                    issueTitleElement.innerText = spotfixHtmlToText(taskCache.issueTitle);
                    issueTitleElement.title = issueTitleElement.innerText;
                }

                spotFixRemoveHighlights();
                if (taskCache.meta && taskCache.nodePath) {
                    spotFixHighlightElements([{...taskCache.meta, taskId: currentTaskId}], this);
                    // A spot of another page has nothing to scroll to here (its path would point to other content)
                    if (typeof spotFixScrollToNodePath === 'function' && spotFixIsCurrentPageUrl(taskCache.meta.pageURL)) {
                        spotFixScrollToNodePath(taskCache.nodePath, currentTaskId);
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
            if (isStaleRender()) {
                return widgetContainer;
            }

            const taskName = taskDetails.task_type === 'PRIVATE' ? '' : tasksFullDetails.taskName || taskDetails?.issueTitle;

            const issueTitleElement = document.querySelector('.doboard_task_widget-issue-title-text');
            if (issueTitleElement) {
                issueTitleElement.innerText = spotfixHtmlToText(taskName || '');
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
                if (spotFixIsSpotLost(meta)) {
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
                // A spot of another page has nothing to scroll to here (its path would point to other content)
                if (typeof spotFixScrollToNodePath === 'function' && spotFixIsCurrentPageUrl(meta.pageURL)) {
                    spotFixScrollToNodePath(nodePath, currentTaskData.taskId);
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

                    // Technical data is kept in the comment text but not shown
                    const commentBody = spotfixHideTechDataInHtml(comment.commentBody);
                    if (!attachmentsHTML && spotfixIsOnlyHiddenContent(commentBody)) {
                        continue;
                    }

                    const baseCommentUrl = spotFixGetTaskBaseUrl(currentTaskData?.taskMeta);
                    const commentTaskId = currentTaskData?.taskId ?? taskDetails?.taskId;
                    const commentLink = `${baseCommentUrl}#spotfix_comment_${commentTaskId}_${comment?.commentId}`;

                    const commentData = {
                        commentAuthorName: comment.commentAuthorName,
                        commentBody: commentBody,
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
                sessionId: spotfixStorage.getItem('spotfix_session_id') || '',
                pageUrl: spotFixNormalizePageUrl(window.location.href),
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

                // The spot may have moved on the page: its highlight (found by the task) is preferred to the path
                spotFixScrollToNodePath(nodePath, item.getAttribute('data-task-id'));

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
            spotFixHighlightElements([{...taskHighlightData, taskId: this.currentActiveTaskId}], this);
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
            } else if (SPOTFIX_TEMPLATE_TEXT_VARS.includes(key)) {
                // Plain text written by users (titles, names): never markup
                replacement = this.escapeHtml(spotfixHtmlToText(value));
            } else if (!String(value).includes('<')) {
                replacement = String(value);
            } else {
                // For HTML content, use ksesFilter to sanitize HTML
                replacement = ksesFilter(String(value), {template: templateName, imgFilter: true});
            }

            // A function keeps "$'" and "$`" in the value from pulling parts of the template into it
            template = template.replaceAll(placeholder, () => replacement);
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
            if ( spotfixStorage.getItem('spotfix_session_id') ) {
                this.setUserMenuData();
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
        // Only http(s) and similar URLs: a "javascript:" URL would run on link.click()
        const safeUrl = getSafeUrl(fileUrl);
        if (safeUrl === '#') {
            return;
        }
        const link = document.createElement('a');
        link.href = safeUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    /**
     * Request the release version without blocking rendering, then update the menu footer if it is shown
     */
    refreshReleaseVersionInBackground() {
        getReleaseVersion().then(() => {
            const version = spotfixStorage.getItem('spotfix_app_version') || SPOTFIX_VERSION;
            document.querySelectorAll('.doboard_task_widget-menu-version').forEach((element) => {
                element.textContent = version ? `Spotfix version ${version}.` : '';
            });
        }).catch(() => {});
    }

    /**
     * Request the current user from user_get. Callers that come at the same time share one request.
     * @return {Promise<Object|undefined>} user record, saved to the local DB as well
     */
    requestCurrentUser() {
        if (!spotfixCurrentUserRequest) {
            spotfixCurrentUserRequest = getUserDetails(this.params)
                .then((user) => {
                    if (user?.user_id) spotfixCurrentUserReceivedAt = Date.now();
                    return user;
                })
                .finally(() => {
                    spotfixCurrentUserRequest = null;
                });
        }
        return spotfixCurrentUserRequest;
    }

    /**
     * Request the current user from user_get without blocking rendering,
     * then update the user menu header if it is still shown for the same user
     */
    refreshUserMenuUserInBackground() {
        // The user has just been received (e.g. right after login): the cached data is fresh
        if (Date.now() - spotfixCurrentUserReceivedAt < SPOTFIX_CURRENT_USER_FRESH_TIME) return;

        const userId = spotfixStorage.getItem('spotfix_user_id');
        this.requestCurrentUser().then((user) => {
            if (!user?.user_id || spotfixStorage.getItem('spotfix_user_id') !== userId) return;
            this.updateUserMenuHeader(user);
        }).catch((error) => {
            console.warn('SpotFix: failed to refresh current user:', error?.message);
        });
    }

    /**
     * Put fresh user data from user_get into the user menu header, if the menu is shown.
     * A field the user does not have is shown as the placeholder, the same as on the first render.
     * @param {Object} user user record from user_get
     */
    updateUserMenuHeader(user) {
        const header = document.querySelector('.doboard_task_widget-user_menu-header');
        if (!header) return;

        const nameElement = header.querySelector('#spotfix_user-menu_name');
        const emailElement = header.querySelector('#spotfix_user-menu_email');
        const avatarElement = header.querySelector('.doboard_task_widget-user_menu-header-avatar');

        if (nameElement) nameElement.textContent = user.name || 'Guest';
        if (emailElement) emailElement.textContent = user.email || getSpotfixEmail() || '';
        if (avatarElement) {
            const avatar = user?.avatar?.s || SpotFixSVGLoader.getAsDataURI('iconAvatar');
            if (avatarElement.getAttribute('src') !== avatar) avatarElement.src = avatar;
        }
    }

    /**
     * Load the current user after login/registration (it fills the local DB) and show it in the user menu.
     * If the request fails, the menu keeps what it already shows.
     */
    async setUserMenuData() {
        if (!spotfixStorage.getItem('spotfix_session_id')) return;

        const userId = spotfixStorage.getItem('spotfix_user_id');
        let user = null;
        try {
            user = await this.requestCurrentUser();
        } catch (error) {
            console.warn('SpotFix: failed to load current user:', error?.message);
        }
        if (!user?.user_id || spotfixStorage.getItem('spotfix_user_id') !== userId) return;
        this.updateUserMenuHeader(user);
    }
}

var spotFixShowDelayTimeout = null;
let spotFixLastHandledSelectionRange = null;
const SPOTFIX_DEBUG = false;
const SPOTFIX_SHOW_DELAY = 1000;
const SPOTFIX_WIDGET_WATCH_INTERVAL = 1000;
// Time for a single-page site to render the new page after its address has changed
const SPOTFIX_PAGE_CHANGE_RENDER_DELAY = 800;
// Later checks for a site that renders the new page content after a request
const SPOTFIX_PAGE_CHANGE_RECHECK_DELAYS = [SPOTFIX_PAGE_CHANGE_RENDER_DELAY, 1500, 3000, 5000];
let spotFixWidgetContainer = null;
// The widget instance that rendered the widget last
let spotFixActiveWidget = null;
// The page (normalized address) the highlights and the spots list were made for
let spotFixWatchedPageUrl = null;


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
    spotFixWatchPageChange();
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

/**
 * Single-page sites change the address without reloading and often reuse the same elements for another content.
 * The highlights of the previous page must not stay on them: when the address changes, the highlights are removed,
 * and the spots list or the opened spot is rendered again for the new page.
 */
function spotFixWatchPageChange() {
    spotFixWatchedPageUrl = spotFixNormalizePageUrl(window.location.href);
    const check = () => {
        const pageUrl = spotFixNormalizePageUrl(window.location.href);
        if (pageUrl === spotFixWatchedPageUrl) {
            return;
        }
        spotFixWatchedPageUrl = pageUrl;
        spotFixRemoveHighlights();
        const widget = spotFixActiveWidget;
        // The view on the screen (menus set only socket_type_name, they must not be closed by a re-render)
        const view = widget ? widget.socket_type_name : null;
        if (['all_issues', 'concrete_issue'].includes(view) && spotFixIsWidgetOpened()) {
            spotFixRefreshForPage(widget, view, pageUrl, 0);
        }
    };
    ['pushState', 'replaceState'].forEach((method) => {
        const original = history[method];
        history[method] = function(...args) {
            const result = original.apply(this, args);
            check();
            return result;
        };
    });
    window.addEventListener('popstate', check);
    window.addEventListener('hashchange', check);
    // Addresses changed in other ways (e.g. a router that keeps its own reference to history.pushState)
    setInterval(check, SPOTFIX_WIDGET_WATCH_INTERVAL);
}

/**
 * Render the spots list or the opened spot again for the new page, once the site has rendered it.
 * The site may render the content later than SPOTFIX_PAGE_CHANGE_RENDER_DELAY (e.g. after a request), or render it
 * again (replacing the highlighted nodes): the page is checked a few more times and rendered again only if a spot
 * that was not found can be found now, or highlights have disappeared.
 * Nothing is done if the user has moved on meanwhile: another address, another widget or another view.
 * @param {CleanTalkWidgetDoboard} widget
 * @param {string} view
 * @param {string} pageUrl
 * @param {int} attempt
 * @param {int} [highlights] Highlighted nodes after the previous render
 * @param {string[]} [lostTaskIds] Spots of this page that were not found at the previous check
 */
function spotFixRefreshForPage(widget, view, pageUrl, attempt, highlights = 0, lostTaskIds = []) {
    const delay = SPOTFIX_PAGE_CHANGE_RECHECK_DELAYS[attempt];
    setTimeout(async () => {
        // The site may have detached the widget while changing the page: it is put back before the refresh
        spotFixRestoreDetachedWidget();
        if (!spotFixIsPageRefreshStillWanted(widget, view, pageUrl)) {
            return;
        }
        const lostNow = spotFixGetLostSpotsOnPage(widget, view);
        const needsRender = attempt === 0 || lostTaskIds.some((taskId) => !lostNow.includes(taskId)) ||
            spotFixCountHighlights() < highlights;
        if (!needsRender) {
            // Nothing has changed yet: checked again later
        } else if (view === 'concrete_issue' && spotFixHasCommentDraft(widget)) {
            // A re-render would drop the comment being written: only the spot is highlighted again
            spotFixHighlightOpenedSpot(widget);
        } else {
            // The cached view was made before the site rendered the page ("content lost", "No longer relevant")
            spotFixDropPageCache(widget, view);
            // Dropped after its requests if a newer render starts (the user closes the widget or opens another view)
            await widget.createWidgetElement(view, false, false, true);
        }
        if (attempt + 1 < SPOTFIX_PAGE_CHANGE_RECHECK_DELAYS.length &&
            spotFixIsPageRefreshStillWanted(widget, view, pageUrl)) {
            spotFixRefreshForPage(widget, view, pageUrl, attempt + 1, Math.max(highlights, spotFixCountHighlights()),
                spotFixGetLostSpotsOnPage(widget, view));
        }
    }, delay);
}

/**
 * Highlighted nodes on the page (texts, elements, images)
 * @return {int}
 */
function spotFixCountHighlights() {
    return document.querySelectorAll('[' + SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE + ']').length;
}

/**
 * Is the widget still showing the same view for the same page
 * @param {CleanTalkWidgetDoboard} widget
 * @param {string} view
 * @param {string} pageUrl
 * @return {boolean}
 */
function spotFixIsPageRefreshStillWanted(widget, view, pageUrl) {
    return spotFixActiveWidget === widget &&
        widget.socket_type_name === view &&
        spotFixWatchedPageUrl === pageUrl &&
        spotFixIsWidgetOpened();
}

/**
 * Is the widget opened (a list, an issue or a menu), also while the site has detached it from the page
 * (spotFixRestoreDetachedWidget puts it back)
 * @return {boolean}
 */
function spotFixIsWidgetOpened() {
    const selector = '.doboard_task_widget-container';
    return !!document.querySelector(selector) ||
        !!(spotFixWidgetContainer && !spotFixWidgetContainer.isConnected &&
            spotFixWidgetContainer.querySelector(selector));
}

/**
 * Forget the cached spots list or opened spot: they show whether the spots were found on the page
 * @param {CleanTalkWidgetDoboard} widget
 * @param {string} view
 */
function spotFixDropPageCache(widget, view) {
    if (view === 'concrete_issue') {
        if (widget.concreteIssueCache) {
            delete widget.concreteIssueCache[widget.currentActiveTaskId];
        }
    } else {
        widget.htmlCacheTimestamp = 0;
    }
}

/**
 * Has the user started writing a comment in the opened spot: a text or files to attach
 * @param {CleanTalkWidgetDoboard} widget
 * @return {boolean}
 */
function spotFixHasCommentDraft(widget) {
    if (widget.fileUploader && typeof widget.fileUploader.hasFiles === 'function' && widget.fileUploader.hasFiles()) {
        return true;
    }
    const editor = window.MessageEditorIframe;
    if (!editor || typeof editor.getContent !== 'function') {
        return false;
    }
    // An inert template: images and handlers in the draft are not loaded or run here
    const template = document.createElement('template');
    template.innerHTML = editor.getContent() || '';
    const container = template.content;
    return container.textContent.trim() !== '' || !!container.querySelector('img');
}

/**
 * Highlight the spot of the opened issue again, without re-rendering the widget
 * @param {CleanTalkWidgetDoboard} widget
 */
function spotFixHighlightOpenedSpot(widget) {
    const taskId = widget.currentActiveTaskId;
    const cache = widget.concreteIssueCache ? widget.concreteIssueCache[taskId] : null;
    spotFixRemoveHighlights();
    if (cache && cache.meta && cache.nodePath) {
        spotFixHighlightElements([{...cache.meta, taskId}], widget);
    }
}

/**
 * Tasks of the spots of this page (the opened one for a concrete issue) that are not found on it
 * @param {CleanTalkWidgetDoboard} widget
 * @param {string} view
 * @return {string[]}
 */
function spotFixGetLostSpotsOnPage(widget, view) {
    const tasks = Array.isArray(widget.allTasksData) ? widget.allTasksData : [];
    return tasks.filter((task) => {
        if (view === 'concrete_issue' && String(task.taskId) !== String(widget.currentActiveTaskId)) {
            return false;
        }
        try {
            return spotFixIsSpotLost(task.taskMeta ? JSON.parse(task.taskMeta) : {});
        } catch (e) {
            return false;
        }
    }).map((task) => String(task.taskId));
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
            el.classList.contains('spotfix-image-editor') ||
            el.classList.contains('spotfix-screenshot-notice'))) {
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
        lastMessageText: lastComment ?
            spotfixHideTechDataInHtml(spotfixSanitizeUserHtml(lastComment.commentBody)) :
            'No messages yet',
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
                    commentBody: spotfixSanitizeUserHtml(comment.commentBody),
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
        avatarStyle = `background-image:url(\'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAE9GlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4wLWMwMDAgNzkuMTcxYzI3ZmFiLCAyMDIyLzA4LzE2LTIyOjM1OjQxICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgMjQuMCAoTWFjaW50b3NoKSIgeG1wOkNyZWF0ZURhdGU9IjIwMjQtMDQtMTBUMTk6MDg6MDkrMDU6MDAiIHhtcDpNb2RpZnlEYXRlPSIyMDI0LTA0LTEwVDE5OjIxOjA4KzA1OjAwIiB4bXA6TWV0YWRhdGFEYXRlPSIyMDI0LTA0LTEwVDE5OjIxOjA4KzA1OjAwIiBkYzpmb3JtYXQ9ImltYWdlL3BuZyIgcGhvdG9zaG9wOkNvbG9yTW9kZT0iMyIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDoxNWRjOWI0Yy04ZWVmLTRkNTEtYmE0MS1kOTkzZTZmNjNmMTIiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6MTVkYzliNGMtOGVlZi00ZDUxLWJhNDEtZDk5M2U2ZjYzZjEyIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6MTVkYzliNGMtOGVlZi00ZDUxLWJhNDEtZDk5M2U2ZjYzZjEyIj4gPHhtcE1NOkhpc3Rvcnk+IDxyZGY6U2VxPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0iY3JlYXRlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDoxNWRjOWI0Yy04ZWVmLTRkNTEtYmE0MS1kOTkzZTZmNjNmMTIiIHN0RXZ0OndoZW49IjIwMjQtMDQtMTBUMTk6MDg6MDkrMDU6MDAiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCAyNC4wIChNYWNpbnRvc2gpIi8+IDwvcmRmOlNlcT4gPC94bXBNTTpIaXN0b3J5PiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PuPRTtsAAAAJcEhZcwAADsQAAA7EAZUrDhsAAAL0UExURUdwTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKGw/wAAAAAAAAAAAAAAAAAAAAAAAAAAAKOy/6Sw/gAAAAAAAAAAAAAAAIKPz6Kw/6Cw/6Kx/6Gw/6Gw/6Gw/6Gv/qCw/6Gw/6i0/6Oy/67D/6Gw/6Gx/6ez/6u9/6Gw/6Kx/6i5/624/6Cy/wAAAJ6r/6Oy/6W1/qCv/4aR1LPE/4eU0o+d3qGw/6Sy/6Ku/6Cv/KGw/6Cu/4WT1KKr/5up9Q8RGhodK7jI/4mY1K27/6Cv/8PW/7LE/6Gw/7nL/1RchUVLbbnN/0pXfBQVHjY5U2Vwm2ZwnyMmNrDB/6e2/629/7XG/6Kw/6Kw/67A/629/3N+vKe3/77Q/52r7HmEtrPE/6Oz8RgaKbTF/7TG/xgaKnaCtsLV/6Sv/7TI/wCv/6Gw/wAAAKCv/6e2/73O/6a1/6Oz/6u7/7zN/6q5/7fJ/629/7PD/wAAAQwNE5+u/7DA/6S0/7bH/7XG/6Gx/6i4/yUoOQQFBwICA7HC/7nL/zM4UouY3RcaJK+//y4ySL7Q/ygsPx8iME9WfTA1TXJ8sp2s9VxkjoSQ0RESGl9ok5up9XR/t213rRQWHkRKbJKf53mEwUxSeKGv+qy8/5Ce4jk+WQkKDjxBYCouQpSh6lZfiEFHZVpijJ6t/GFqmWdxoT5DY4eU1mp0qXiDvHyHxZak5n2KxlFZg8LU/32Kv4mV2ZSj7FBYgJGe50VLbS7TJ5EAAACrdFJOUwAPCsvhFe/y+w0C/fc8LUGd9SWvHnW1BPOTw/7NCbtcyNpxsr+4WVKbIETkCOiij0d96tQGEhCmijeFGGxw0Gp6qZhKxmbeYCtNG9NMgKzX5iduYwXl2GVVAZNEVKrs9opx5j/ZFcMIER77LlsYnDAbbDlLDH3+/v2wIlDxy8E95PP9un2PvJ1Pv2VX9kmOqeG89a2m+efFg2aYq9fPqexM0cHR6vWeMdh9ztTtu0oAAA1/SURBVHja7FxnWBPZGs5SQoAAocMiJEjv0qQEpMhCgAVRUFFEaYq9d7f3vb333u99ZpIAafTQ24Jg13XtfV3b7t1d7/65cyaTBiFMkknbZ94f6DOZnG/eOd/56jmhUEiQIEGCBAkSJEiQIEGCBAkSJEiQIEGCBAkS1o6cUAeH0FVWT8OeBaNg2Vs3D6dlMIZlTlZNJAtwoNHB3xyrJmKLMAgqYYch/9haM49YBximp1AoKcicOMRaOxFfCsXX2omgqhVWUmL1qoUtdpr1L3YV87vOyh1igYxHgZU7RATZiGLRvL8NwRZiuRy+DTwcARFHckYsB6l+MOyXasUEUjwichM8C1bEBcBwQMWKAs+E3AiPQGsLTVwSy1fDcxGQ5FPmYjWhSmA4IwnWgjhGuI0V0HDxj1N/bhrdz49OV79GzXexcBrMF1XefFCCd7ULpyTV0TG1hONS7Z0QqjJTLzItmEZRsvwxVzOyXDWshVjXLEaF/J7kIgulESEPEO0S3FK0WLPoBDvsxkURFkhjTxj2dOURvgvd6xvhid0ctsfSeCRi9jXSFd/9rvkBsm+UWdZ0YGs80mO+O6qaDx5srlK9spKBrXpXC1rkaAoIh2Ro+GxXTX1d7ZbSho2vvLKxoXRLbV19zWY5fR+ZfbaYRe+PPk9M9VwSO9eXboLmYFPp+l9vQ2+ojkG/6m8RNGxkqzxvdgq4rf49DSTk2P5ePeCSmod+OcgCXD0b9R0BL826vKF2uxTSju3HPgBq6Yz6lBJz8/BCfUKhuhVdV1m6EAsUnaXfQRZ9MOp7oszLIwpV8lD1dKOyCcILbhNCBdXNCi+z1kjQWD1P7dqBV6UQfnC5/9lPyUeNhRnrLIGoVkSqXtpbK9WFB9Av4fsUbzDOCvMlKqFzeGzYCOkMLvSvf+aitsus/kNVr9bt5kKQPkz47/yDZj5/wkQDDJULx1/ViwdYKIK//BXEXmbJUaKAA4hR8WSNGyG90Tn8xzeBOzKHEUazj5Uqy0MKGYBOwWEwJcvMFLerhHuVkIH46FMwYq7JFQvNoQjkweUJRsCYplYukIBQlQtkA2QwOiWnboIowbQ8XgYvT5lxv94NEcDko8dg1OUmJVKo9u72bpISQITLE02CANSkKSF4dcq0tknKhYiYEtFXsImdiZ1aaLKbEBoIpPxbIKI3HY9q4LvYioVOFA+I2/u/dmToapMRWaQ6IVs3QYRByv8M1O1MxSNDzd4fI44HMiWjYGxTVe0iEVk+igirm0AiUGvPBDJ4vml4pDggstASlq9XdM4bbUQS4Q7PAE+bYppiNSJqTaDr2kyfGBp8Y4jQGYGE0rPI8MUmIVIOeh9YY639soRLKBGp4Js5VQCjqJVbYohq6+kzvpRQHhBX9AlafU10M2LNbmV2vHpbjVZ4hOAJQXSL24FMNOJOqHnZK41AwtctfYUqB3pheSaz5E8ionlArb03ZETQwkr6El9CabglxKhNRcjL9uim0T9AhBPhCkCC1aEQFZPgRphGJarMRTCDivzFwpNdnYTzgKChM4iAt34arJS5ItGDABrL8xQD+vnkZjiBfZZJ2B7eesgIED5ApuPmCYqrt4+7YqOBp6FZCpMlHyspMnwpuFKsUknbYgwivLbbiIjXwPhLwyMVDW2WIdF9uLxP6x4fLq9n5ioLabuMwQNqFX2MiPgCa2vFRsTL5yU5XE8a0fLmf0GOvXp5cbHsvzuNQgTi30dEfLNTWSnPKZBvMtBn3b+A9SrhNPVvhygTht3GISICqfvIb9SsZhr2MIwXdOWxBGvqMzizPgBvB9tIUmocIhLg2/t/ry6Wg71XuyW68cjFZmNOZrBuDXJZRm7zUeMQ6XqEiBg7unmWZA5mPnUq4aGdF9g2WoOHr0AiE9mSqTEOD0h8ZxCGzz5onLtobeE5fQztiEe/kKnpIyc7Ral5n9QoPDpFj5AAZYy7T4P0TPTB4nXqe1DnUcYg5LMEVMnqjEGEyx3/L8jbp4fqNC5dqg59+XC0Tztf5Jmj2Of+207iaUjH+eIvgISHw7UaxXsU4i59LQW9o9XseTMS1NeyXvKlvC0mmAXE6xl+dv8tMP4lYd+H8/T1wX4v2lIcRICdc9aSCbhhdjDzd72CcQLz3JYhft+X9wZkox8WdZbOF8OCBhNjYR5sMI7W03YR8g2K/aevdwm6eESE8i3j/K4jd6ewgTu+FHChhqp55K+ClfG3FoBO8ZoF4nq5n4UHJ06PXuP3ClsN4MJt7Rvii6+fvo0lU/DAvWfDyMtpmvecBojwFz41ALYhZC+YopQVyrm09598ckrCl7S16EWCJx4WdR++OzkoH2/s7rPhISTPkVbOK32xal1Na8MAx1YwJ2Y5TZGodNy4//l5sUAkFrbgN8lSnnBIIOq7/PDjMcVAgzdmugVdUi5ihX81v2xXXM0HPyQfx3e2wGtxgUr22zHxfOb6VbFgWCIW8lq1B+o8oVgiGG47debTb6YGlENMnr7eK+pDtIrb8O4OLYId6XiODeAnAlTMO5TWrnySwUvTVx4+vXy1TyIQiCRd4jZhH4/Ha2np7m5B/u0TCsVdkh6BQCK8evnJuSu3O1Tew2D/3VGxYBxdbFsqm7VKxUcEp2opUJLzwzcH1SoTA2cnb508/fjJmTunHiAvv+2aeHwc4cRr5Z668+jpxXMnb01eGlD7xs2Rc0euCbpagC9pqtuxkEh8qoVrsavj4Hd/8KNLg3M3wQ90XJrqn5yYmB4ZmZ643T811jGg4ab+KxfODwnGeUDpGtbXrKMseKoM32IH5jdYNyJOFErV/nd+/L3+DlgntJ8deT7zdZugpw31q6V1jVW45OEzvws7xPmweWfdaz+5MjLV0b4wh5tTt54/Hr06zu+5xgOGrmH3vuN45aAOEcfmLjRE4eiZ52/9/qFjb4xeOHfy3nQ/oknq+tY+0DHWP33v5LkLX53nSfiicWGLbM/pvh3N+EVwcIYosqAxzoDNklXbPjj0/i9/8XPo/NejZz7/5MLMxYsXZy48eXpm9M55qEXcyx/u7WrrQ7Rpe8OH6+trtoKUQAfjEoc3aJSF8XaGFpCb9zZWHnr3Z2//+W9/7+3p6e2VSIaA7eprObppY9OW2vX/rmzc26z7sCvRWgLOwpDWxEp3RluP79jfWHPgxIYTBw7U7N9xfGuz/oMtRxOrBAJSXfNCx1RXUXxYYlk0sOKDTq1SrByUZ0HHO/QqB6kU6CzkUIQrVqArjCaqZGoWKEum+hz6dZMXsVlZZj2Mbp/FMqSIPautwDTTwYjYiHi6oW0FzY0eU2Ipk0FMo0fWeguQj+Xuk5uRYioSKXtUW2/lRGwQ9EhMVgZ+MYzsDKNvxg/k5DBUziwHl3kQZjXU2tNJIWXF9r5GIsEuLgtRPbNsl0Cs1ZyzYcDOM5PJIdQC2HCYZWlr1I4nE75hAIs8s+Pj1I9BU1nxmVnRXgYunBS2y9rMeBZVbWh6knG2cMjhqSHdo8WxPP0T1y7fw7bR4Ue0nGzYe5avTfT3ZM16OzJ4GtkggteWXuTPcteUwNKphbZhaf5l3llF4cVuGa4eHlElbHtwDNyeXRLl4eGa4VYcXpTlXeafFmZbSNX0/LAfy78oHUy2cY096OnGoBGMy6rMEDua9sw8wNmZRqO7Ozi4u9NoNOcA7XfTKoLSs1zQti0wLSHG5JGhvpMcbAXMTLOl0mCD4Ey1TcvMUV1qYJMenGFEIos0bma1YWdELE5PC1oW567L87vHLQtKS88Nd4uywSmIMCz0omJTOS7FzKzE9Pz4cp9Q2+TgQruKJCr4ORFqUoVdYXCybahPeXx+emIWs9iFkxqLe+qJhs6q6+SbEsgGP/DCDkzxddJrMRoDoFQJ636AU6+f3PGCcZUT9fO87nqdsNPzR5BAKYdunN9OQoe2MRURR3djHUxEJ3sxxVREKNn/b+dsdhIGojBqoZRCY4QIgokSLUyCJSSQEONGFiILExZKoj4GT8Y7ynRouVBiMr93c09YsOrH7XSmZ4Z2rLxx1SnV+opv1ynvr8Wnp/1ayZw1PsXDsh9UFRtEvZB0bKkGfnkYm2iYj14EbJctXBWyYMCGI6b7tPxzwXavPReFGMg9XonJnr4FZ+exYr+QCnjqN1DMLSjPdjtob7hYh1Ox38ad/UJELptyG33ZtAcquZBluirGn2D0xaB+ma7ZLW0Xkufe7l+CU8mFlDO36uzuTmH6Y26kt1dVKCTPrUVim12VXLgqw3++6GOT8eck/eLtWrt7b7cQmDsaq+bCA3bzA17M9rMeJ4UYyT1t4pN/5p1dWtq5hU73Dva9E53u10ln1809O/xetTyvleyHQckToz786uWevzGFzWa2wvAjeWOq80Lq7nOP8YqqIGsbMz7VnbnPPWXFwGJPyFaSq6xxY84XH+aN+Mtl7nmNf+UaH/gPb7I6vWDwnMqas3ruvxMr+QmOCYNVyTVN3mGj9KNvsFiIIbS3TnYeHiTrnq7BYnEwZ75LuQGDxSI3WP76e6BvsFhAg/0eJQbED6sQ4waLeWkZNVjUzm7UYHGHX4MGi35DNGawWFgwWCwsGCwWVgyWIAiCIAiCIAiCIAiCIAiCIAgU/gAyRDCHjvicJQAAAABJRU5ErkJggg==');`;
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

const SPOTFIX_KSES_URL_ATTRS = ['href', 'src', 'data-attachment-url'];
const SPOTFIX_SAFE_LINK_SCHEMES = ['http', 'https', 'mailto', 'tel'];
const SPOTFIX_SAFE_SRC_SCHEMES = ['http', 'https', 'blob'];
// CSS properties that let user content leave its place and cover the page or the widget
const SPOTFIX_USER_STYLE_DENYLIST = ['position', 'z-index', 'inset', 'top', 'right', 'bottom', 'left'];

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

    // Content written by users (comments) must not contain form controls, ids or data attributes:
    // they could imitate widget forms or be picked up by the widget's own selectors
    const isUserContent = !!(options && options.userContent);
    if (isUserContent) {
        allowedTags = {...allowedTags, input: false, label: false, textarea: false, button: false};
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    function clean(node) {
        if (node.nodeType === Node.ELEMENT_NODE) {
            const tag = node.tagName.toLowerCase();

            if (!allowedTags[tag]) {
                node.remove();
                return;
            }

            [...node.attributes].forEach(attr => {
                const attrName = attr.name.toLowerCase();
                const isUrlAttr = SPOTFIX_KSES_URL_ATTRS.includes(attrName);
                if (!allowedAttrs[tag]?.includes(attrName) ||
                    attrName.startsWith('on') || // Remove event handlers
                    spotfixNormalizeAttrValue(attr.value).includes('javascript:') ||
                    (isUrlAttr && !spotfixIsSafeAttrUrl(attr.value, attrName === 'src')) ||
                    (isUserContent && (attrName === 'id' || attrName.startsWith('data-')))) {
                    node.removeAttribute(attr.name);
                }
            });

            if (isUserContent && node.hasAttribute('style')) {
                spotfixStripUnsafeUserStyles(node);
            }
        }
        [...node.childNodes].forEach(clean);
    }
    [...doc.body.childNodes].forEach(clean);
    return doc.body.innerHTML;
}

/**
 * Lowercase an attribute value and drop whitespace and control characters:
 * browsers ignore them inside URLs, so "java&#9;script:" still runs as "javascript:"
 * @param {string} value
 * @return {string}
 */
function spotfixNormalizeAttrValue(value) {
    // eslint-disable-next-line no-control-regex
    return String(value || '').replace(/[\u0000- \u007f-\u009f]/g, '').toLowerCase();
}

/**
 * Whether a URL attribute value is safe: relative URLs and a short list of schemes only
 * @param {string} value
 * @param {boolean} isImageSrc - images may also use data:image/ URLs
 * @return {boolean}
 */
function spotfixIsSafeAttrUrl(value, isImageSrc) {
    const normalized = spotfixNormalizeAttrValue(value);
    const schemeMatch = normalized.match(/^([a-z][a-z0-9+.-]*):/);
    if (!schemeMatch) {
        return true; // relative URL, anchor or empty value
    }
    const scheme = schemeMatch[1];
    if (isImageSrc) {
        return SPOTFIX_SAFE_SRC_SCHEMES.includes(scheme) || normalized.startsWith('data:image/');
    }
    return SPOTFIX_SAFE_LINK_SCHEMES.includes(scheme);
}

/**
 * Remove positioning and loads of external resources (url(), image-set()) from the inline style of user content
 * @param {HTMLElement} node
 */
function spotfixStripUnsafeUserStyles(node) {
    const style = node.style;
    if (!style) {
        node.removeAttribute('style');
        return;
    }
    // Values that load something from outside: a viewer's browser would request the author's server
    const loadsExternal = (prop) => /url\(|image-set\(/i.test(style.getPropertyValue(prop));
    const unsafeProps = [...style].filter((prop) => SPOTFIX_USER_STYLE_DENYLIST.includes(prop) || loadsExternal(prop));
    const hasUnsafe = unsafeProps.length > 0 ||
        SPOTFIX_USER_STYLE_DENYLIST.some((prop) => style.getPropertyValue(prop) !== '');
    if (!hasUnsafe) {
        return;
    }
    unsafeProps.forEach((prop) => style.removeProperty(prop));
    SPOTFIX_USER_STYLE_DENYLIST.forEach((prop) => style.removeProperty(prop));
    if (!node.getAttribute('style').trim()) {
        node.removeAttribute('style');
    }
}

/**
 * Sanitize HTML written by users (comment bodies) before any other processing
 * @param {string} html
 * @return {string}
 */
function spotfixSanitizeUserHtml(html) {
    return ksesFilter(String(html || ''), {userContent: true});
}

// Template variables that hold plain text written by users: shown as text, tags are not rendered
const SPOTFIX_TEMPLATE_TEXT_VARS = [
    'taskTitle', 'taskName', 'issueTitle', 'taskAuthorInitials', 'attachmentFilename', 'imageAlt',
    'userName', 'userNameLoginBlock', 'email', 'selectedText', 'taskPageUrl', 'taskPageUrlFull',
];

/**
 * Text of an HTML string: entities are decoded and tags dropped, as the old raw insert displayed them
 * @param {*} value
 * @return {string}
 */
function spotfixHtmlToText(value) {
    const doc = new DOMParser().parseFromString(String(value ?? ''), 'text/html');
    return doc.body.textContent || '';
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
const SPOTFIX_HIGHLIGHT_CLASS = 'doboard_task_widget-text_selection';
const SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS = 'doboard_task_widget-text_selection_tooltip';
const SPOTFIX_IMAGE_HIGHLIGHT_CLASS = 'doboard_task_widget-image_selection';
const SPOTFIX_ELEMENT_HIGHLIGHT_CLASS = 'doboard_task_widget-element_selection';
const SPOTFIX_WIDGET_ROOT_CLASS = 'doboard_task_widget';
// Attribute marking the page nodes highlighted for a task (to scroll to the actual spot place)
const SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE = 'data-spotfix-task-id';
// Characters of the text around a text spot kept in its metadata
const SPOTFIX_TEXT_CONTEXT_LENGTH = 32;
// The closest part of that context: still matching when the text a bit farther from the spot was edited
const SPOTFIX_TEXT_NEAR_CONTEXT_LENGTH = 8;
// A spot without stored context (or an element spot) is looked for on the whole page only if its text is
// at least this long: a short text may occur once on the page by chance, in an unrelated place
const SPOTFIX_PAGE_SEARCH_MIN_LENGTH = 20;
// A shorter text without context is looked for on the whole page only in an element whose path ends the same way
// (see spotFixIsPathTailMatching); a text shorter than this is never looked for on the whole page
const SPOTFIX_PAGE_SEARCH_SHORT_LENGTH = 6;
// The number of the last path indexes that must match
const SPOTFIX_PATH_TAIL_LENGTH = 1;
// The largest index of a node path step (a sanity limit for the stored metadata)
const SPOTFIX_NODE_PATH_MAX_INDEX = 100000;
// Longer image addresses are not stored
const SPOTFIX_IMAGE_URL_MAX_LENGTH = 2048;
// Query parameters of signed (temporary access) links: S3, CloudFront, Google Cloud Storage, Azure SAS, tokens.
// They are removed from a stored image address, so the spot metadata never gives access to a private image.
const SPOTFIX_URL_SECRET_PARAM = new RegExp('^(x-amz-.*|x-goog-.*|signature|key-pair-id|policy|expires|' +
    'googleaccessid|awsaccesskeyid|ossaccesskeyid|sig|se|sp|sv|sr|ss|srt|st|spr|skoid|sktid|skt|ske|sks|skv|' +
    'token|access_token|auth|authorization|jwt|hmac)$', 'i');
// The text the widget's tooltip added to element spots stored by the old code (textContent with the tooltip)
const SPOTFIX_LEGACY_TOOLTIP_TEXT =
    /(This issue already fixed\.|We are already working on this issue\.)\s*You can see history\s*Here/g;
// Elements whose text is not a page content, or where a highlight <span> cannot be inserted
const SPOTFIX_NON_CONTENT_TAGS = [
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'TEXTAREA', 'SELECT', 'OPTION', 'OPTGROUP',
];
const SPOTFIX_HTML_NAMESPACE = 'http://www.w3.org/1999/xhtml';
// Raw page characters around an element read to get its context (markup indentation is collapsed afterwards)
const SPOTFIX_ELEMENT_CONTEXT_WINDOW = 2000;
// More elements than this matching the cheap signals of a changed element spot: too ambiguous to check the context
const SPOTFIX_ELEMENT_CANDIDATES_MAX = 50;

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
    // The widget and the tooltips of highlights are not the page content: a spot there could not be found again
    if (spotFixIsWidgetNode(commonNode)) {
        spotFixDebugLog('`spotFixGetSelectedData` skip: Selection is inside the widget');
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
    let textPrefix = '';
    let textSuffix = '';
    let elementTags = '';
    let elementSignals = {};

    switch (selectionType) {
        case SPOTFIX_SELECTION_TYPE_TEXT: {
            if (range.toString().trim().length === 0) {
                spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection text is empty`');
                return null;
            }
            // Positions are counted in the text of the anchor element (the one nodePath points to),
            // the same way spotFixLocateText / spotFixFindTextBounds read them back.
            const anchorElement = spotFixGetAnchorElement(commonNode);
            const textNodes = spotFixGetTextNodes(anchorElement);
            const anchorText = textNodes.map((node) => node.data).join('');
            const rawStart = spotFixGetTextOffset(textNodes, range.startContainer, range.startOffset);
            const rawEnd = spotFixGetTextOffset(textNodes, range.endContainer, range.endOffset);
            const rawText = anchorText.slice(rawStart, rawEnd);
            selectedText = rawText.trim();
            if (selectedText.length === 0) {
                spotFixDebugLog('`spotFixGetSelectedData` skip by `Selection text is empty`');
                return null;
            }
            // Trim the positions together with the text
            startSelectPosition = rawStart + (rawText.length - rawText.trimStart().length);
            endSelectPosition = startSelectPosition + selectedText.length;
            nodePath = spotFixCalculateNodePath(anchorElement);
            // The page text around the selection (not limited by the anchor element, which may be a short <b> or <i>):
            // finds the right place when the text repeats or the content has moved
            ({textPrefix, textSuffix} = spotFixGetTextContext(range, rawText.length - rawText.trimStart().length,
                selectedText));
            break;
        }

        case SPOTFIX_SELECTION_TYPE_IMG:
            const imgElement = range.startContainer;
            const selectedImage = spotFixGetSelectedImage(selection);
            selectedText = spotFixGetImageLabel(selectedImage);
            nodePath = spotFixCalculateNodePath(selectedImage);
            // The image address (without access tokens): finds the image when the content has moved
            imageUrl = spotFixCleanImageUrl(selectedImage.currentSrc || selectedImage.src || '');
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
            // Without the widget's tooltips: the same text spotFixIsSpotElement compares
            selectedText = spotFixGetTextNodes(element).map((node) => node.data).join('');
            // The tags of the element and its children: tells the element from another one at the same path
            // (an element without text cannot be checked by the text)
            elementTags = spotFixGetElementTags(element);
            // Id, classes and the page text around the element: find it when its own text changes
            // (counters, dates), see spotFixIsChangedSpotElement
            elementSignals = {
                elementId: element.id || '',
                elementClasses: spotFixGetElementClasses(element),
                ...spotFixGetElementContext(element),
            };
            nodePath = spotFixCalculateNodePath(element);
            // For elements, positions represent the element's position in parent
            startSelectPosition = Array.from(element.parentNode.children).indexOf(element);
            endSelectPosition = startSelectPosition + 1;
            break;
    }

    // Get page URL
    const pageURL = window.location.href;

    const selectedData = {
        startSelectPosition,
        endSelectPosition,
        selectedText: selectedText.trim(),
        pageURL,
        nodePath,
        selectionType,
        imageUrl: selectionType === SPOTFIX_SELECTION_TYPE_IMG ? imageUrl : '',
    };
    if (selectionType === SPOTFIX_SELECTION_TYPE_TEXT) {
        selectedData.textPrefix = textPrefix;
        selectedData.textSuffix = textSuffix;
    }
    if (selectionType === SPOTFIX_SELECTION_TYPE_ELEMENT) {
        selectedData.elementTags = elementTags;
        Object.assign(selectedData, elementSignals);
    }
    return selectedData;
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
                if (userHighlightStatuses[spot?.taskId] === undefined) return true;
                return userHighlightStatuses[spot?.taskId];
            });
        }
    }

    if (spotsToBeHighlighted.length === 0) return;

    // One task is highlighted once: a spot passed twice, or already highlighted, must not be wrapped twice
    const seenTasks = new Set();
    spotsToBeHighlighted = spotsToBeHighlighted.filter((spot) => {
        if (spot?.taskId === undefined || spot?.taskId === null || spot?.taskId === '') {
            return true;
        }
        const taskId = String(spot.taskId);
        if (seenTasks.has(taskId) ||
            document.querySelector(spotFixGetHighlightSelector(taskId))) {
            return false;
        }
        seenTasks.add(taskId);
        return true;
    });

    // Every spot is located and highlighted on its own: several spots in one element are all shown
    spotsToBeHighlighted.forEach((spot) => {
        // nodePath validating: is array
        if (!spot?.nodePath || !Array.isArray(spot?.nodePath)) {
            spotFixDebugLog('Invalid spot: missing or invalid nodePath: ' + spot);
            return;
        }

        // nodePath validating: is valid indexes list
        if (!spotFixIsValidNodePath(spot.nodePath)) {
            spotFixDebugLog('Invalid nodePath format: ' + spot.nodePath);
            return;
        }

        // A spot of another page must not be looked for on this one: its nodePath may point to any element here
        if (spot.pageURL && !spotFixIsCurrentPageUrl(spot.pageURL)) {
            spotFixDebugLog('Spot belongs to another page: ' + spot.pageURL);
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
            ![
                SPOTFIX_SELECTION_TYPE_TEXT,
                SPOTFIX_SELECTION_TYPE_IMG,
                SPOTFIX_SELECTION_TYPE_ELEMENT,
            ].includes(spot.selectionType)
        ) {
            spotFixDebugLog('Invalid selection type: ' + spot.selectionType);
            return;
        }

        let place = null;
        try {
            place = spotFixLocateSpot(spot);
        } catch (error) {
            spotFixDebugLog('Error locating the spot: ' + error);
        }
        if (!place) {
            spotFixDebugLog('The spot is not found on the page: ' + spot.nodePath);
            return;
        }

        // MAIN LOGIC: highlight for the different types
        switch (place.type) {
        case SPOTFIX_SELECTION_TYPE_IMG:
            spotFixHighlightImageElement(place.element, spot.taskId);
            break;

        case SPOTFIX_SELECTION_TYPE_ELEMENT:
            spotFixHighlightNestedElement(place.element, spot.taskId);
            break;

        case SPOTFIX_SELECTION_TYPE_TEXT:
            try {
                spotFixHighlightText(place, spot, widgetInstance);
            } catch (error) {
                spotFixDebugLog('Error updating element content: ' + error);
            }
            break;
        }
    });
}

/**
 * Find the place of the spot on the current page.
 * The element of nodePath is checked first; when the content has moved (nodePath points to another element),
 * the spot is looked for on the whole page, and only an unambiguous match is used.
 * Only what is already on the page is ever returned: nothing is inserted from the metadata.
 * @param {object} spot Spot metadata
 * @return {{type: string, element: Element}|{type: string, textNodes: Text[], start: int, end: int}|null}
 */
function spotFixLocateSpot(spot) {
    if (!spot || !Array.isArray(spot.nodePath) || !spotFixIsValidNodePath(spot.nodePath)) {
        return null;
    }
    let element = spotFixRetrieveNodeFromPath(spot.nodePath);
    if (element && spotFixIsWidgetNode(element)) {
        element = null;
    }

    switch (spot.selectionType) {
    case SPOTFIX_SELECTION_TYPE_TEXT:
        return spotFixLocateText(spot, element);

    case SPOTFIX_SELECTION_TYPE_IMG: {
        const image = element && spotFixIsSpotImage(spot, element) ? element : spotFixFindSpotImage(spot);
        return image ? {type: SPOTFIX_SELECTION_TYPE_IMG, element: image} : null;
    }

    case SPOTFIX_SELECTION_TYPE_ELEMENT: {
        let found = element && spotFixIsSpotElement(spot, element) ? element : spotFixFindSpotElement(spot);
        if (found && found === element) {
            // The elements were reordered or a look-alike was inserted at the path: if the text around the path
            // element differs on both sides and exactly one other element has the stored text around it, it is that one
            found = spotFixPreferContextMatch(spot, found);
        }
        if (!found) {
            // The element text has changed: found by its other signals
            found = spotFixFindChangedSpotElement(spot, element);
        }
        return found ? {type: SPOTFIX_SELECTION_TYPE_ELEMENT, element: found} : null;
    }
    }
    return null;
}

/**
 * Is the spot of the current page lost: its content was changed, deleted or moved to another URL.
 * Spots without a selection type (they are never highlighted) are checked by the path only.
 * @param {object} meta Spot metadata
 * @return {boolean}
 */
function spotFixIsSpotLost(meta) {
    if (!meta || !meta.nodePath || !spotFixIsCurrentPageUrl(meta.pageURL)) {
        return false;
    }
    if (!meta.selectionType) {
        return !spotFixRetrieveNodeFromPath(meta.nodePath);
    }
    try {
        return !spotFixLocateSpot(meta);
    } catch (e) {
        return true;
    }
}

/**
 * Tags of the element and of its children as they are without highlights, e.g. "DIV>HR,BR,HR"
 * @param {Element} element
 * @return {string}
 */
function spotFixGetElementTags(element) {
    return element.tagName + '>' + spotFixGetCleanChildren(element).map((child) => child.tagName).join(',');
}

/**
 * Text with whitespace collapsed
 * @param {string} text
 * @return {string}
 */
function spotFixCollapseText(text) {
    return text.replace(/\s+/g, ' ').trim();
}

/**
 * The text an element spot is compared by: collapsed, without the tooltip text stored by the old code
 * @param {object} spot
 * @return {string}
 */
function spotFixGetElementSpotText(spot) {
    if (typeof spot.selectedText !== 'string') {
        return '';
    }
    return spotFixCollapseText(spotFixCollapseText(spot.selectedText).replace(SPOTFIX_LEGACY_TOOLTIP_TEXT, ''));
}

/**
 * Find the element of an element spot on the whole page by its text. Used only when it is unambiguous:
 * one element has this text, or the elements that have it are nested in one another (wrappers around the content)
 * and only one of them is as deep as the stored path.
 * @param {object} spot
 * @return {Element|null}
 */
function spotFixFindSpotElement(spot) {
    if (!document.body) {
        return null;
    }
    const spotText = spotFixGetElementSpotText(spot);
    if (spotText.length < SPOTFIX_PAGE_SEARCH_MIN_LENGTH) {
        return spotFixFindSpotElementByTags(spot);
    }
    const candidates = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT, {
        acceptNode(node) {
            if (
                !spotFixCanHoldHighlight(node) ||
                node.classList.contains(SPOTFIX_WIDGET_ROOT_CLASS) ||
                node.classList.contains(SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS)
            ) {
                return NodeFilter.FILTER_REJECT;
            }
            if (spotFixIsHighlightWrapper(node)) {
                return NodeFilter.FILTER_SKIP;
            }
            // Cheap check first: the element text must contain the spot text. A tooltip of another highlight
            // inside the element breaks its text, so then the text is taken without tooltips (slower)
            const text = node.querySelector('.' + SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS) ?
                spotFixGetTextNodes(node).map((textNode) => textNode.data).join('') :
                node.textContent;
            return spotFixCollapseText(text).includes(spotText) ?
                NodeFilter.FILTER_ACCEPT :
                NodeFilter.FILTER_REJECT;
        },
    });
    let node;
    while ((node = walker.nextNode())) {
        if (node.childNodes.length > 1 && spotFixIsSpotElement(spot, node)) {
            candidates.push(node);
        }
    }
    if (candidates.length === 1) {
        return candidates[0];
    }
    const nested = candidates.every((item, i) => i === 0 || candidates[i - 1].contains(item));
    if (candidates.length === 0 || !nested) {
        return null;
    }
    const sameDepth = candidates.filter((item) => spotFixCalculateNodePath(item).length === spot.nodePath.length);
    return sameDepth.length === 1 ? sameDepth[0] : null;
}

/**
 * The element of the path matches the spot, but the page text around it differs from the stored one on both sides:
 * another element that is the spot too and has exactly the stored text around it (the only one) is preferred.
 * Otherwise the path element is kept (e.g. the text around it was edited).
 * @param {object} spot
 * @param {Element} element
 * @return {Element}
 */
function spotFixPreferContextMatch(spot, element) {
    if (!spotFixHasElementSignals(spot) || !spot.elementPrefix || !spot.elementSuffix || !document.body) {
        return element;
    }
    const page = spotFixGetPageText();
    const context = spotFixGetElementContext(element, page);
    if (context.elementPrefix === spot.elementPrefix || context.elementSuffix === spot.elementSuffix) {
        return element;
    }
    const tagName = spot.elementTags.split('>')[0];
    const candidates = Array.from(document.body.getElementsByTagName(tagName)).filter((item) =>
        item !== element && item.childNodes.length > 1 && !spotFixIsWidgetNode(item) &&
        spot.elementTags === spotFixGetElementTags(item));
    if (candidates.length > SPOTFIX_ELEMENT_CANDIDATES_MAX) {
        return element;
    }
    const matches = candidates.filter((item) => {
        const itemContext = spotFixGetElementContext(item, page);
        return itemContext.elementPrefix === spot.elementPrefix && itemContext.elementSuffix === spot.elementSuffix &&
            spotFixIsSpotElement(spot, item);
    });
    return matches.length === 1 ? matches[0] : element;
}

/**
 * Find an element spot with a short or empty text (e.g. a block of <hr>s) by the stored tags of the element
 * and its children. Like a short text spot, it is trusted only if one element on the page matches
 * and it stands where the spot element stood (see spotFixIsPathTailMatching).
 * @param {object} spot
 * @return {Element|null}
 */
function spotFixFindSpotElementByTags(spot) {
    if (typeof spot.elementTags !== 'string' || spot.elementTags === '') {
        return null;
    }
    const tagName = spot.elementTags.split('>')[0];
    const candidates = Array.from(document.body.getElementsByTagName(tagName)).filter((element) =>
        !spotFixIsWidgetNode(element) && spotFixIsSpotElement(spot, element));
    if (candidates.length !== 1) {
        return null;
    }
    return spotFixIsPathTailMatching(spotFixCalculateNodePath(candidates[0]), spot.nodePath) ? candidates[0] : null;
}

/**
 * Is the element of nodePath still the element of the spot: its text is the stored one.
 * The text is compared without the widget's tooltips and with whitespace collapsed;
 * a spot stored with an empty text (an element without text, e.g. <hr>s) needs an element without text;
 * spots stored without a text field are checked by the path only, as before.
 * @param {object} spot
 * @param {Element} element
 * @return {boolean}
 */
function spotFixIsSpotElement(spot, element) {
    // An element spot is created only on an element with several child nodes
    if (element.childNodes.length <= 1) {
        return false;
    }
    if (typeof spot.elementTags === 'string' && spot.elementTags !== '' &&
        spot.elementTags !== spotFixGetElementTags(element)) {
        return false;
    }
    if (typeof spot.selectedText !== 'string') {
        return true;
    }
    const elementText = spotFixCollapseText(spotFixGetTextNodes(element).map((node) => node.data).join(''));
    if (spot.selectedText.trim() === '') {
        // Without a text the tags only would match any identical block (e.g. another divider at the same path)
        return elementText === '' && spotFixIsSameEmptyElement(spot, element);
    }
    // Another element has the stored id: that one is the spot, not this look-alike. An id that is not on the page
    // any more is no evidence (sites often generate ids anew on every load)
    if (spot.elementId && element.id !== spot.elementId && document.getElementById(spot.elementId)) {
        return false;
    }
    // Element spots stored by the old code may contain the text of a highlight tooltip
    return elementText === spotFixCollapseText(spot.selectedText) || elementText === spotFixGetElementSpotText(spot);
}

/**
 * An element spot without a text (e.g. a block of <hr>s): is the element the one of the spot by its stored id
 * and the page text around it. One side of the text is enough (the text on the other side may have been edited);
 * an identical block elsewhere has another text around it. Spots stored without these signals are not checked.
 * @param {object} spot
 * @param {Element} element
 * @return {boolean}
 */
function spotFixIsSameEmptyElement(spot, element) {
    if (spot.elementId && element.id !== spot.elementId) {
        return false;
    }
    // Nothing to tell the element by (no id and no text around it when the spot was made): accepted as before
    if (!spotFixHasElementSignals(spot) || (!spot.elementPrefix && !spot.elementSuffix && !spot.elementId)) {
        return true;
    }
    const context = spotFixGetElementContext(element);
    // An empty side is no evidence: after the first or the last divider is deleted, another one may have no text
    // on that side too
    return (!!spot.elementPrefix && context.elementPrefix === spot.elementPrefix) ||
        (!!spot.elementSuffix && context.elementSuffix === spot.elementSuffix) ||
        (!!spot.elementId && element.id === spot.elementId);
}

/**
 * Classes of the element without the widget's own ones, sorted: "card card--big"
 * @param {Element} element
 * @return {string}
 */
function spotFixGetElementClasses(element) {
    return Array.from(element.classList)
        .filter((name) => !name.startsWith(SPOTFIX_WIDGET_ROOT_CLASS))
        .sort()
        .join(' ');
}

/**
 * The page text right before and right after the element (whitespace collapsed)
 * @param {Element} element
 * @param {{nodes: Text[], text: string}} [page] The page text, when it is already collected
 * @return {{elementPrefix: string, elementSuffix: string}}
 */
function spotFixGetElementContext(element, page) {
    page = page || spotFixGetPageText();
    const start = spotFixGetTextOffset(page.nodes, element, 0);
    const end = spotFixGetTextOffset(page.nodes, element, element.childNodes.length);
    // Markup indentation may take many characters: a wider part is collapsed, then cut
    const before = spotFixCollapseText(page.text.slice(Math.max(0, start - SPOTFIX_ELEMENT_CONTEXT_WINDOW), start));
    const after = spotFixCollapseText(page.text.slice(end, end + SPOTFIX_ELEMENT_CONTEXT_WINDOW));
    return {
        elementPrefix: before.slice(-SPOTFIX_TEXT_CONTEXT_LENGTH),
        elementSuffix: after.slice(0, SPOTFIX_TEXT_CONTEXT_LENGTH),
    };
}

/**
 * Text nodes of the page and their joined text
 * @return {{nodes: Text[], text: string}}
 */
function spotFixGetPageText() {
    // Collected once and reused by all spot lookups until the page changes (the site, a highlight, the widget):
    // pending mutation records are taken synchronously, so a change made just before is never missed
    if (!document.body) {
        return {nodes: [], text: ''};
    }
    if (!spotFixPageTextObserver || spotFixPageTextObserved !== document.body) {
        if (spotFixPageTextObserver) {
            spotFixPageTextObserver.disconnect();
        }
        spotFixPageTextObserver = new MutationObserver(() => {
            spotFixPageTextCache = null;
        });
        spotFixPageTextObserver.observe(document.body, {childList: true, subtree: true, characterData: true});
        spotFixPageTextObserved = document.body;
        spotFixPageTextCache = null;
    }
    if (spotFixPageTextObserver.takeRecords().length > 0) {
        spotFixPageTextCache = null;
    }
    if (!spotFixPageTextCache) {
        const nodes = spotFixGetPageTextNodes();
        spotFixPageTextCache = {nodes, text: nodes.map((node) => node.data).join('')};
    }
    return spotFixPageTextCache;
}

// The page text cache of spotFixGetPageText and the observer that drops it when the page changes
let spotFixPageTextCache = null;
let spotFixPageTextObserver = null;
let spotFixPageTextObserved = null;

/**
 * Is the element the one of an element spot whose own text has changed (a counter, a date).
 * Checked by the signals stored with the spot:
 *  - structure: the tags of the element and its children (elementTags);
 *  - identity: the same id, or the same classes;
 *  - context: the same page text right before and right after the element.
 * Two signals of three are needed, but the classes are not unique (identical cards of a list): classes and structure
 * are trusted only together with the context. An id is unique: id and structure are enough.
 * The context must match on both sides: when the spot element is removed, its neighbour inherits one side.
 * An element with the unchanged text and structure needs only one side (its neighbour was removed or changed).
 * Spots stored without these signals (by older versions) are not checked this way.
 * @param {object} spot
 * @param {Element} element
 * @param {{nodes: Text[], text: string}} [page] The page text, when it is already collected
 * @return {boolean}
 */
function spotFixIsChangedSpotElement(spot, element, page) {
    if (!spotFixHasElementSignals(spot) || element.childNodes.length <= 1 || spotFixIsWidgetNode(element)) {
        return false;
    }
    // Another element has the stored id: that one is the spot (as in spotFixIsSpotElement)
    if (spot.elementId && element.id !== spot.elementId && document.getElementById(spot.elementId)) {
        return false;
    }
    const structure = spot.elementTags === spotFixGetElementTags(element);
    const sameId = !!spot.elementId && element.id === spot.elementId;
    const sameClasses = !!spot.elementClasses && spotFixGetElementClasses(element) === spot.elementClasses;
    if (sameId && structure) {
        return true;
    }
    if (!structure && !sameId && !sameClasses) {
        return false;
    }
    // Both sides: when the spot element is removed, the next element gets its text before it (and the previous one
    // gets its text after it), so one side alone would point to a neighbour
    const context = spotFixGetElementContext(element, page);
    const samePrefix = !!spot.elementPrefix && context.elementPrefix === spot.elementPrefix;
    const sameSuffix = !!spot.elementSuffix && context.elementSuffix === spot.elementSuffix;
    const sameContext = !!(spot.elementPrefix || spot.elementSuffix) &&
        context.elementPrefix === spot.elementPrefix && context.elementSuffix === spot.elementSuffix;
    if (sameContext && (structure || sameId || sameClasses)) {
        return true;
    }
    // The element itself is unchanged (text and structure) and a neighbour was removed or changed: one side is enough
    return (samePrefix || sameSuffix) && spotFixIsSpotElement(spot, element);
}

/**
 * Was the element spot stored with the signals of spotFixIsChangedSpotElement
 * @param {object} spot
 * @return {boolean}
 */
function spotFixHasElementSignals(spot) {
    return typeof spot.elementTags === 'string' && spot.elementTags !== '' &&
        typeof spot.elementPrefix === 'string' && typeof spot.elementSuffix === 'string';
}

/**
 * Find the element of an element spot whose text has changed (see spotFixIsChangedSpotElement):
 * the element of nodePath first, then the only matching element of the same tag on the page
 * @param {object} spot
 * @param {Element|null} pathElement The element of nodePath
 * @return {Element|null}
 */
function spotFixFindChangedSpotElement(spot, pathElement) {
    if (!spotFixHasElementSignals(spot) || !document.body) {
        return null;
    }
    const page = spotFixGetPageText();
    if (pathElement && spotFixIsChangedSpotElement(spot, pathElement, page)) {
        return pathElement;
    }
    // An id is unique: the element with the stored id is checked first, whatever the number of look-alikes
    const byId = spot.elementId ? document.getElementById(spot.elementId) : null;
    if (byId && spotFixIsChangedSpotElement(spot, byId, page)) {
        return byId;
    }
    const tagName = spot.elementTags.split('>')[0];
    // The cheap signals first: the context is checked only for the elements that can still match
    const candidates = Array.from(document.body.getElementsByTagName(tagName)).filter((element) =>
        element.childNodes.length > 1 && !spotFixIsWidgetNode(element) && (
            spot.elementTags === spotFixGetElementTags(element) ||
            (!!spot.elementId && element.id === spot.elementId) ||
            (!!spot.elementClasses && spotFixGetElementClasses(element) === spot.elementClasses)
        ));
    if (candidates.length > SPOTFIX_ELEMENT_CANDIDATES_MAX) {
        return null;
    }
    const matches = candidates.filter((element) => spotFixIsChangedSpotElement(spot, element, page));
    return matches.length === 1 ? matches[0] : null;
}

/**
 * Find the text of a text spot: in the element of nodePath, then on the whole page
 * @param {object} spot
 * @param {Element|null} element The element of nodePath
 * @return {{type: string, textNodes: Text[], start: int, end: int}|null}
 */
function spotFixLocateText(spot, element) {
    const quote = spot.selectedText;
    if (!quote || typeof quote !== 'string') {
        spotFixDebugLog('Provided metadata is invalid.');
        return null;
    }

    if (element) {
        // Only the text that can be highlighted (as on the whole page): a quote left only in a <script> is lost
        const textNodes = spotFixGetContentTextNodes(element);
        const text = textNodes.map((node) => node.data).join('');
        const bounds = spotFixFindTextBounds(
            text,
            quote,
            parseInt(spot.startSelectPosition) || 0,
            parseInt(spot.endSelectPosition) || 0,
            spot,
        );
        if (bounds && spotFixIsPageContextAround(spot, text, textNodes, bounds)) {
            return {type: SPOTFIX_SELECTION_TYPE_TEXT, textNodes, start: bounds.start, end: bounds.end};
        }
    }

    // The content has moved: look for the text on the whole page
    const {nodes: pageTextNodes, text: pageText} = spotFixGetPageText();
    const index = spotFixFindQuote(pageText, quote, spot, false);
    if (index === -1) {
        return null;
    }
    // A short text without context may occur once on the page by chance: it is trusted only in an element
    // that stands where the spot element stood (same depth, same last indexes; content added above changes
    // only the upper part of the path)
    const hasContext = !!(spot.textPrefix || spot.textSuffix);
    if (!hasContext && quote.trim().length < SPOTFIX_PAGE_SEARCH_MIN_LENGTH) {
        const anchor = spotFixGetTextRangeAnchor(pageTextNodes, index, index + quote.length);
        if (!anchor || !spotFixIsPathTailMatching(spotFixCalculateNodePath(anchor), spot.nodePath)) {
            return null;
        }
    }
    return {type: SPOTFIX_SELECTION_TYPE_TEXT, textNodes: pageTextNodes, start: index, end: index + quote.length};
}

/**
 * The text found in the element of nodePath: is its stored context not contradicted by the page.
 * When the quote fills the element (e.g. <i>word</i>), the element has no text around it to compare the context
 * with, so any element with the same word would pass: then the context is compared with the page text around it.
 * Accepted if one side matches there, if there is nothing to compare there either, or if the text occurs
 * only once on the page (the context was edited on both sides).
 * @param {object} spot
 * @param {string} text Element text
 * @param {Text[]} textNodes Element text nodes
 * @param {{start: int, end: int}} bounds The text in the element
 * @return {boolean}
 */
function spotFixIsPageContextAround(spot, text, textNodes, bounds) {
    const prefix = typeof spot.textPrefix === 'string' ? spot.textPrefix : '';
    const suffix = typeof spot.textSuffix === 'string' ? spot.textSuffix : '';
    if (!prefix && !suffix) {
        return true;
    }
    // The element holds the whole stored context around the text: it has been checked there
    // (a part of it, e.g. the spaces of <span> needle </span>, would let an identical element pass)
    const hasFullPrefix = !prefix || bounds.start >= prefix.length;
    const hasFullSuffix = !suffix || text.length - bounds.end >= suffix.length;
    if (hasFullPrefix && hasFullSuffix) {
        return true;
    }

    const quote = text.slice(bounds.start, bounds.end);
    let position = 0;
    let startNode = null;
    let startOffset = 0;
    for (const node of textNodes) {
        if (bounds.start < position + node.data.length) {
            startNode = node;
            startOffset = bounds.start - position;
            break;
        }
        position += node.data.length;
    }
    const {nodes: pageTextNodes, text: pageText} = spotFixGetPageText();
    const pageIndex = startNode ? spotFixGetTextOffset(pageTextNodes, startNode, startOffset) : -1;
    if (pageIndex < 0 || pageText.slice(pageIndex, pageIndex + quote.length) !== quote) {
        // The element text is not a part of the page text (e.g. a hidden element): nothing to compare with
        return true;
    }
    const pageBefore = spotFixIsPrefixMatching(pageText, pageIndex, prefix);
    const pageAfter = spotFixIsSuffixMatching(pageText, pageIndex + quote.length, suffix);
    if (pageBefore === true || pageAfter === true || spotFixIsContextUnknown(pageBefore, pageAfter, prefix, suffix)) {
        return true;
    }
    return pageText.indexOf(quote) === pageText.lastIndexOf(quote);
}

/**
 * The page element the [start, end) part of the joined text is in (as spotFixGetSelectedData anchors a selection)
 * @param {Text[]} textNodes
 * @param {int} start
 * @param {int} end
 * @return {Element|null}
 */
function spotFixGetTextRangeAnchor(textNodes, start, end) {
    let position = 0;
    let first = null;
    let last = null;
    for (const node of textNodes) {
        const nodeStart = position;
        position += node.data.length;
        if (position <= start || nodeStart >= end) {
            continue;
        }
        first = first || node;
        last = node;
    }
    if (!first) {
        return null;
    }
    const range = document.createRange();
    range.setStartBefore(first);
    range.setEndAfter(last);
    let common = range.commonAncestorContainer;
    if (first === last) {
        common = first.parentNode;
    }
    return spotFixGetAnchorElement(common);
}

/**
 * Do two node paths have the same depth and the same last indexes
 * @param {int[]} path
 * @param {int[]} storedPath
 * @return {boolean}
 */
function spotFixIsPathTailMatching(path, storedPath) {
    if (!Array.isArray(path) || !Array.isArray(storedPath) || path.length !== storedPath.length) {
        return false;
    }
    const tail = Math.min(SPOTFIX_PATH_TAIL_LENGTH, path.length);
    return path.slice(-tail).every((index, i) => index === storedPath[storedPath.length - tail + i]);
}

/**
 * Highlight image element by adding class
 * @param {Element} element
 * @param {int|string} taskId
 */
function spotFixHighlightImageElement(element, taskId) {
    if (element.tagName !== 'IMG') {
        spotFixDebugLog('Expected IMG element for image highlight, got: ' + element.tagName);
        return;
    }
    element.classList.add(SPOTFIX_IMAGE_HIGHLIGHT_CLASS);
    spotFixMarkHighlight(element, taskId);
}

/**
 * Highlight nested element by adding class
 * @param {Element} element
 * @param {int|string} taskId
 */
function spotFixHighlightNestedElement(element, taskId) {
    element.classList.add(SPOTFIX_ELEMENT_HIGHLIGHT_CLASS);
    spotFixMarkHighlight(element, taskId);
}

/**
 * Remember which task a highlighted node belongs to. One image or element may be the spot of several tasks:
 * the attribute keeps all of them, separated by spaces (see spotFixGetHighlightSelector)
 * @param {Element} element
 * @param {int|string} taskId
 */
function spotFixMarkHighlight(element, taskId) {
    if (taskId === undefined || taskId === null || taskId === '') {
        return;
    }
    const id = String(taskId).trim();
    const ids = (element.getAttribute(SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE) || '').split(/\s+/).filter(Boolean);
    if (id && !ids.includes(id)) {
        ids.push(id);
        element.setAttribute(SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE, ids.join(' '));
    }
}

/**
 * Selector of the highlighted nodes of the task
 * @param {int|string} taskId
 * @return {string}
 */
function spotFixGetHighlightSelector(taskId) {
    return `[${SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE}~="${CSS.escape(String(taskId).trim())}"]`;
}

/**
 * Highlight the located text of a spot with span wrapping
 * @param {{textNodes: Text[], start: int, end: int}} place
 * @param {object} spot
 * @param {object} widgetInstance
 */
function spotFixHighlightText(place, spot, widgetInstance) {
    // Wrap every text node of the range separately: the page elements are never split, moved or replaced,
    // so spotFixRemoveHighlights() brings the DOM back exactly as it was.
    const wrappers = spotFixWrapTextRange(place.textNodes, place.start, place.end);
    if (wrappers.length === 0) {
        return;
    }
    wrappers.forEach((wrapper) => spotFixMarkHighlight(wrapper, spot.taskId));

    const tooltipTitleText = spot.isFixed ?
        `This issue already fixed.` :
        `We are already working on this issue.`;
    const safeTaskId = String(spot.taskId ?? '').replace(/[^\w-]/g, '');

    const tooltipSpan = document.createElement('span');
    tooltipSpan.className = SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS;
    tooltipSpan.innerHTML = `
        <div class="doboard_task_widget-text_selection_tooltip_element">
            <span class="doboard_task_widget-text_selection_tooltip_icon"></span>
            <span>
                <div>${tooltipTitleText}</div>
                <div>You can see history <span class="doboard_task_widget-see-task doboard_task_widget-see-task__task-id-${safeTaskId}">Here</span></div>
            </span>
        </div>
    `;
    wrappers[0].insertBefore(tooltipSpan, wrappers[0].firstChild);
    // A highlight broken into several lines: the tooltip is put over the start of the text,
    // not in the middle of the box between the first and the last line
    tooltipSpan.classList.toggle(SPOTFIX_TOOLTIP_MULTILINE_CLASS, wrappers[0].getClientRects().length > 1);

    const link = tooltipSpan.querySelector('.doboard_task_widget-see-task');
    if (link && widgetInstance) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            widgetInstance.currentActiveTaskId = safeTaskId;
            widgetInstance.showOneTask();
        });
    }
}

const SPOTFIX_TOOLTIP_MULTILINE_CLASS = 'doboard_task_widget-text_selection_tooltip--multiline';

/**
 * Scroll to the spot: to its actual highlight if it is on the page, otherwise to the element of the path
 * @param {array} path - The path to the element
 * @param {int|string} [taskId] - The task of the spot
 * @return {boolean} - True if the element was found and scrolled to, false otherwise
 */
function spotFixScrollToNodePath(path, taskId) {
    let node = null;
    if (taskId !== undefined && taskId !== null && taskId !== '') {
        node = document.querySelector(spotFixGetHighlightSelector(taskId));
    }
    if (!node) {
        node = spotFixRetrieveNodeFromPath(path);
    }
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

    document.querySelectorAll(`[${SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE}]`).forEach((element) => {
        element.removeAttribute(SPOTFIX_HIGHLIGHT_TASK_ATTRIBUTE);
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
        // Long lists, tables and feeds can have thousands of siblings
        return Number.isInteger(index) && index >= 0 && index < SPOTFIX_NODE_PATH_MAX_INDEX;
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
 * Calculate the path of a DOM node: indexes of element children from document down to the node.
 * The widget's highlight wrappers and tooltips are ignored, so the path is the same as on the page
 * without highlights (that is how spotFixRetrieveNodeFromPath reads it back).
 *
 * @param {Node} node
 * @return {int[]}
 */
function spotFixCalculateNodePath(node) {
    const path = [];
    while (node && node !== document) {
        const parent = spotFixGetCleanParent(node);
        if (!parent) {
            break;
        }
        const siblings = parent === document ? Array.from(document.children) : spotFixGetCleanChildren(parent);
        path.unshift(siblings.indexOf(node));
        node = parent;
    }

    return path;
}

/**
 * Page address without the parts that do not change the page:
 * tracking parameters, a trailing slash and an in-page anchor (#spotfix_..., #section).
 * Other parameters and SPA hash routes (#/page, #!/page) are kept: they can define the page.
 * @param {string} url
 * @return {string}
 */
function spotFixNormalizePageUrl(url) {
    try {
        const parsed = new URL(url, window.location.href);
        const trackingParam = /^(utm_.*|fbclid|gclid|dclid|gbraid|wbraid|msclkid|yclid|_ga|_gl|mc_cid|mc_eid)$/i;
        Array.from(parsed.searchParams.keys())
            .filter((key) => trackingParam.test(key))
            .forEach((key) => parsed.searchParams.delete(key));
        if (!/^#!?\//.test(parsed.hash)) {
            parsed.hash = '';
        }
        // The query is always serialized the same way: deleting a parameter re-encodes the rest (%20 -> +)
        const search = parsed.searchParams.toString();
        return parsed.origin + parsed.pathname.replace(/\/+$/, '') + (search ? '?' + search : '') + parsed.hash;
    } catch (e) {
        return String(url);
    }
}

/**
 * Is the address the same page as the current one
 * @param {string} url
 * @return {boolean}
 */
function spotFixIsCurrentPageUrl(url) {
    if (typeof url !== 'string' || url === '') {
        return false;
    }
    return spotFixNormalizePageUrl(url) === spotFixNormalizePageUrl(window.location.href);
}

/**
 * Is the node a part of the widget itself (not of the page)
 * @param {Node} node
 * @return {boolean}
 */
function spotFixIsWidgetNode(node) {
    const element = node && node.nodeType === Node.ELEMENT_NODE ? node : node && node.parentElement;
    return !!element && !!element.closest('.' + SPOTFIX_WIDGET_ROOT_CLASS + ', .' + SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS);
}

/**
 * Text nodes of the whole page in document order: without the widget, its tooltips and non-content elements
 * @return {Text[]}
 */
function spotFixGetPageTextNodes() {
    const nodes = [];
    if (!document.body) {
        return nodes;
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            if (node.nodeType === Node.TEXT_NODE) {
                return NodeFilter.FILTER_ACCEPT;
            }
            if (
                !spotFixCanHoldHighlight(node) ||
                node.classList.contains(SPOTFIX_WIDGET_ROOT_CLASS) ||
                node.classList.contains(SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS)
            ) {
                return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_SKIP;
        },
    });
    let node;
    while ((node = walker.nextNode())) {
        nodes.push(node);
    }
    return nodes;
}

/**
 * Can a highlight <span> be put into the element: an HTML content element (not SVG / MathML, script, form field)
 * @param {Element} element
 * @return {boolean}
 */
function spotFixCanHoldHighlight(element) {
    return !!element &&
        element.namespaceURI === SPOTFIX_HTML_NAMESPACE &&
        !SPOTFIX_NON_CONTENT_TAGS.includes(element.tagName);
}

/**
 * Find the spot text in a text.
 * Spots created with the text around them (textPrefix / textSuffix) are matched by that context.
 * Inside the element of nodePath a single occurrence is enough; on the whole page an occurrence is used only if
 * its context matches, or (for spots without context) if the text is long enough and occurs once on the page.
 * @param {string} text
 * @param {string} quote The spot text
 * @param {object} spot Spot metadata
 * @param {boolean} insideAnchor Is the text the one of the nodePath element
 * @return {int} Position of the text or -1
 */
function spotFixFindQuote(text, quote, spot, insideAnchor) {
    const occurrences = [];
    let index = text.indexOf(quote);
    while (index !== -1) {
        occurrences.push(index);
        index = text.indexOf(quote, index + 1);
    }
    if (occurrences.length === 0) {
        return -1;
    }

    const prefix = typeof spot.textPrefix === 'string' ? spot.textPrefix : '';
    const suffix = typeof spot.textSuffix === 'string' ? spot.textSuffix : '';
    if (prefix || suffix) {
        const before = (i) => spotFixIsPrefixMatching(text, i, prefix);
        const after = (i) => spotFixIsSuffixMatching(text, i + quote.length, suffix);
        const both = occurrences.filter((i) => spotFixIsContextMatching(before(i), after(i), prefix, suffix));
        if (both.length === 1) {
            return both[0];
        }
        if (both.length > 1) {
            return -1;
        }
        // The text around was edited on one side
        const oneSide = occurrences.filter((i) => before(i) || after(i));
        if (oneSide.length === 1) {
            return oneSide[0];
        }
        if (!insideAnchor) {
            return -1;
        }
        // The context was edited on both sides. Inside the element of the path a single occurrence is accepted
        // only if the text right next to it is still the stored one on one side: otherwise the path may point
        // to another element with the same phrase (the right one is then looked for on the whole page)
        const near = occurrences.filter((i) =>
            spotFixIsPrefixMatching(text, i, prefix.slice(-SPOTFIX_TEXT_NEAR_CONTEXT_LENGTH)) ||
            spotFixIsSuffixMatching(text, i + quote.length, suffix.slice(0, SPOTFIX_TEXT_NEAR_CONTEXT_LENGTH)));
        return occurrences.length === 1 && near.length === 1 ? near[0] : -1;
    } else if (!insideAnchor && quote.trim().length < SPOTFIX_PAGE_SEARCH_SHORT_LENGTH) {
        return -1;
    }

    return occurrences.length === 1 ? occurrences[0] : -1;
}

/**
 * The page text around a selection
 * @param {Range} range
 * @param {int} lead Whitespace trimmed at the selection start
 * @param {string} selectedText The trimmed selection text
 * @return {{textPrefix: string, textSuffix: string}}
 */
function spotFixGetTextContext(range, lead, selectedText) {
    const pageTextNodes = spotFixGetPageTextNodes();
    const pageText = pageTextNodes.map((node) => node.data).join('');
    const start = spotFixGetTextOffset(pageTextNodes, range.startContainer, range.startOffset) + lead;
    const end = start + selectedText.length;
    if (pageText.slice(start, end) !== selectedText) {
        return {textPrefix: '', textSuffix: ''};
    }
    return {
        textPrefix: pageText.slice(Math.max(0, start - SPOTFIX_TEXT_CONTEXT_LENGTH), start),
        textSuffix: pageText.slice(end, end + SPOTFIX_TEXT_CONTEXT_LENGTH),
    };
}

/**
 * Does the stored context of the spot (if any) match on at least one side of the position
 * @param {string} text
 * @param {string} quote
 * @param {int} index
 * @param {object} spot
 * @return {boolean}
 */
function spotFixIsContextAround(text, quote, index, spot) {
    const prefix = typeof spot.textPrefix === 'string' ? spot.textPrefix : '';
    const suffix = typeof spot.textSuffix === 'string' ? spot.textSuffix : '';
    if (!prefix && !suffix) {
        return true;
    }
    const before = spotFixIsPrefixMatching(text, index, prefix);
    const after = spotFixIsSuffixMatching(text, index + quote.length, suffix);
    return before === true || after === true || spotFixIsContextUnknown(before, after, prefix, suffix);
}

/**
 * Does the stored context match on both sides: no side mismatches, and at least one side really matches.
 * A side with no text to compare (the spot is at the element edge) is unknown: if both are unknown
 * (e.g. the spot is the whole element text), the context does not contradict the position.
 * @param {boolean|null} before Result of spotFixIsPrefixMatching
 * @param {boolean|null} after Result of spotFixIsSuffixMatching
 * @param {string} prefix
 * @param {string} suffix
 * @return {boolean}
 */
function spotFixIsContextMatching(before, after, prefix, suffix) {
    if ((prefix && before === false) || (suffix && after === false)) {
        return false;
    }
    return before === true || after === true || spotFixIsContextUnknown(before, after, prefix, suffix);
}

/**
 * Is there no text to compare the stored context with on any side that has a stored context
 * @param {boolean|null} before
 * @param {boolean|null} after
 * @param {string} prefix
 * @param {string} suffix
 * @return {boolean}
 */
function spotFixIsContextUnknown(before, after, prefix, suffix) {
    return (!prefix || before === null) && (!suffix || after === null);
}

/**
 * Is the stored text before the spot the same as the text before the position.
 * The context is taken from the page text, so in a short element (e.g. <i>) only its available part is compared.
 * At the start of the text there is nothing to compare: the result is null (unknown), not a match,
 * otherwise any occurrence at the element edge would pass for the spot.
 * @param {string} text
 * @param {int} index Spot start in the text
 * @param {string} prefix
 * @return {boolean|null}
 */
function spotFixIsPrefixMatching(text, index, prefix) {
    if (!prefix) {
        return false;
    }
    if (index >= prefix.length) {
        return text.slice(index - prefix.length, index) === prefix;
    }
    return index === 0 ? null : prefix.endsWith(text.slice(0, index));
}

/**
 * Is the stored text after the spot the same as the text after the position (see spotFixIsPrefixMatching)
 * @param {string} text
 * @param {int} end Spot end in the text
 * @param {string} suffix
 * @return {boolean|null}
 */
function spotFixIsSuffixMatching(text, end, suffix) {
    if (!suffix) {
        return false;
    }
    const available = text.slice(end, end + suffix.length);
    if (available === '') {
        return null;
    }
    return available.length === suffix.length ? available === suffix : suffix.startsWith(available);
}

/**
 * Label an image spot is stored with: "Image (<alt>)"
 * @param {HTMLImageElement} image
 * @return {string}
 */
function spotFixGetImageLabel(image) {
    return `Image (${image.alt ? image.alt : 'no description'})`.trim();
}

/**
 * Addresses the image can be identified by
 * @param {HTMLImageElement} image
 * @return {string[]}
 */
function spotFixGetImageSources(image) {
    const sources = [image.src, image.currentSrc];
    ['data-src', 'data-lazy-src'].forEach((attribute) => {
        const value = image.getAttribute(attribute);
        if (value) {
            sources.push(value);
        }
    });
    // A responsive image shows one of its candidates (srcset, <picture> sources) depending on the screen:
    // the spot stores the one shown then, so all of them identify the image
    const srcsets = [image.getAttribute('srcset'), image.getAttribute('data-srcset')];
    if (image.parentElement && image.parentElement.tagName === 'PICTURE') {
        image.parentElement.querySelectorAll('source').forEach((source) => {
            srcsets.push(source.getAttribute('srcset'), source.getAttribute('data-srcset'));
        });
    }
    srcsets.filter(Boolean).forEach((srcset) => {
        srcset.split(/,\s+/).forEach((candidate) => {
            const url = candidate.trim().split(/\s+/)[0];
            if (url) {
                sources.push(url);
            }
        });
    });
    return sources.map(spotFixCleanImageUrl).filter(Boolean);
}

/**
 * Image address as it is stored with a spot: an absolute http(s) address without the access tokens of signed links,
 * credentials and the hash. Other addresses (data:, blob:, too long ones) are not stored.
 * @param {string} url
 * @return {string}
 */
function spotFixCleanImageUrl(url) {
    if (typeof url !== 'string' || url === '') {
        return '';
    }
    try {
        const parsed = new URL(url, window.location.href);
        // data: images carry no tokens and are often the only way to identify an image without alt;
        // blob: and other addresses live only in the current page session
        if (parsed.protocol === 'data:') {
            return url.length > SPOTFIX_IMAGE_URL_MAX_LENGTH ? '' : url;
        }
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            return '';
        }
        parsed.username = '';
        parsed.password = '';
        parsed.hash = '';
        Array.from(parsed.searchParams.keys())
            .filter((key) => SPOTFIX_URL_SECRET_PARAM.test(key))
            .forEach((key) => parsed.searchParams.delete(key));
        // Always serialized the same way: deleting a parameter re-encodes the rest (%20 -> +)
        const search = parsed.searchParams.toString();
        parsed.search = search ? '?' + search : '';
        return parsed.href.length > SPOTFIX_IMAGE_URL_MAX_LENGTH ? '' : parsed.href;
    } catch (e) {
        return '';
    }
}

/**
 * Is the element the image of the spot.
 * Checked by the stored address, then by the stored label "Image (<alt>)"; spots stored in another format
 * are checked by the tag only, as before.
 * @param {object} spot
 * @param {Element} element
 * @return {boolean}
 */
function spotFixIsSpotImage(spot, element) {
    if (!element || element.tagName !== 'IMG' || spotFixIsWidgetNode(element)) {
        return false;
    }
    const spotImageUrl = spotFixCleanImageUrl(spot.imageUrl);
    if (spotImageUrl && spotFixGetImageSources(element).includes(spotImageUrl)) {
        return true;
    }
    if (!/^Image \([\s\S]*\)$/.test(spot.selectedText || '')) {
        return true;
    }
    const labelMatches = spotFixGetImageLabel(element) === spot.selectedText;
    if (spotImageUrl) {
        // The address has changed (e.g. a CDN parameter): trust a meaningful alt only, and only if no image
        // on the page has the stored address (the image moved) and no other image has the same alt
        return labelMatches && !!element.alt && spotFixFindSpotImage(spot) === element;
    }
    return labelMatches;
}

/**
 * Find the image of the spot on the whole page: by the stored address, or by a non-empty alt.
 * Used only when it is unambiguous.
 * @param {object} spot
 * @return {HTMLImageElement|null}
 */
function spotFixFindSpotImage(spot) {
    const images = Array.from(document.images).filter((image) => !spotFixIsWidgetNode(image));
    let matches = [];
    const spotImageUrl = spotFixCleanImageUrl(spot.imageUrl);
    if (spotImageUrl) {
        matches = images.filter((image) => spotFixGetImageSources(image).includes(spotImageUrl));
    }
    if (
        matches.length === 0 &&
        /^Image \([\s\S]*\)$/.test(spot.selectedText || '') &&
        spot.selectedText !== 'Image (no description)'
    ) {
        matches = images.filter((image) => image.alt && spotFixGetImageLabel(image) === spot.selectedText);
    }
    return matches.length === 1 ? matches[0] : null;
}

/**
 * Is the node a highlight wrapper added by the widget
 * @param {Node} node
 * @return {boolean}
 */
function spotFixIsHighlightWrapper(node) {
    return !!node && node.nodeType === Node.ELEMENT_NODE && node.classList.contains(SPOTFIX_HIGHLIGHT_CLASS);
}

/**
 * Is the node a highlight tooltip added by the widget
 * @param {Node} node
 * @return {boolean}
 */
function spotFixIsHighlightTooltip(node) {
    return !!node && node.nodeType === Node.ELEMENT_NODE && node.classList.contains(SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS);
}

/**
 * Parent of the node, skipping the widget's highlight wrappers
 * @param {Node} node
 * @return {Node|null}
 */
function spotFixGetCleanParent(node) {
    let parent = node.parentNode;
    while (parent && spotFixIsHighlightWrapper(parent)) {
        parent = parent.parentNode;
    }
    return parent;
}

/**
 * Element children as they are without highlights: wrappers are replaced by their children, tooltips dropped
 * @param {Element} parent
 * @return {Element[]}
 */
function spotFixGetCleanChildren(parent) {
    const result = [];
    for (const child of parent.children) {
        if (spotFixIsHighlightTooltip(child)) {
            continue;
        }
        if (spotFixIsHighlightWrapper(child)) {
            result.push(...spotFixGetCleanChildren(child));
        } else {
            result.push(child);
        }
    }
    return result;
}

/**
 * The page element a text selection is anchored to: the closest element that is not a part of the widget's highlight
 * @param {Node} node
 * @return {Element}
 */
function spotFixGetAnchorElement(node) {
    let element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    while (
        element && element.parentElement &&
        (spotFixIsHighlightWrapper(element) || element.closest('.' + SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS))
    ) {
        element = element.parentElement;
    }
    return element;
}

/**
 * Text nodes of the element in document order, without the widget's tooltips
 * @param {Element} element
 * @return {Text[]}
 */
function spotFixGetTextNodes(element) {
    const nodes = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            if (spotFixIsHighlightTooltip(node)) {
                return NodeFilter.FILTER_REJECT;
            }
            return node.nodeType === Node.TEXT_NODE ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        },
    });
    let node;
    while ((node = walker.nextNode())) {
        nodes.push(node);
    }
    return nodes;
}

/**
 * Text nodes of the element that can be highlighted: without non-content elements (script, style, SVG, form fields),
 * the widget and its tooltips, the same as spotFixGetPageTextNodes takes on the whole page
 * @param {Element} element
 * @return {Text[]}
 */
function spotFixGetContentTextNodes(element) {
    if (!spotFixCanHoldHighlight(element) || spotFixIsWidgetNode(element)) {
        return [];
    }
    const nodes = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            if (node.nodeType === Node.TEXT_NODE) {
                return NodeFilter.FILTER_ACCEPT;
            }
            if (
                !spotFixCanHoldHighlight(node) ||
                node.classList.contains(SPOTFIX_WIDGET_ROOT_CLASS) ||
                node.classList.contains(SPOTFIX_HIGHLIGHT_TOOLTIP_CLASS)
            ) {
                return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_SKIP;
        },
    });
    let node;
    while ((node = walker.nextNode())) {
        nodes.push(node);
    }
    return nodes;
}

/**
 * Position of a range boundary point in the joined text of the text nodes
 * @param {Text[]} textNodes
 * @param {Node} container
 * @param {int} offset
 * @return {int}
 */
function spotFixGetTextOffset(textNodes, container, offset) {
    let position = 0;
    if (container.nodeType === Node.TEXT_NODE) {
        for (const node of textNodes) {
            if (node === container) {
                return position + offset;
            }
            position += node.data.length;
        }
        position = 0;
    }

    // The point is between nodes (or inside a tooltip): count the text before it
    const point = document.createRange();
    point.setStart(container, offset);
    point.collapse(true);
    for (const node of textNodes) {
        if (point.comparePoint(node, 0) >= 0) {
            break;
        }
        position += node.data.length;
    }
    return position;
}

/**
 * Find the spot text in the element text.
 * 1. The stored positions point exactly at the text.
 * 2. Legacy spots: the positions include whitespace that was trimmed from the stored text.
 * 3. The text has been edited around the spot, or legacy positions were counted from a nested text node:
 *    the occurrence is chosen by the stored context, or the text is used if it occurs only once.
 * @param {string} text Element text
 * @param {string} selectedText Spot text
 * @param {int} start
 * @param {int} end
 * @param {object} [spot] Spot metadata (for the stored context)
 * @return {{start: int, end: int}|null}
 */
function spotFixFindTextBounds(text, selectedText, start, end, spot = {}) {
    if (start >= 0 && start <= end && end <= text.length) {
        const slice = text.slice(start, end);
        if (slice === selectedText && spotFixIsContextAround(text, selectedText, start, spot)) {
            return {start, end};
        }
        const lead = slice.length - slice.trimStart().length;
        if (slice.trim() === selectedText && spotFixIsContextAround(text, selectedText, start + lead, spot)) {
            return {start: start + lead, end: start + lead + selectedText.length};
        }
    }

    const index = spotFixFindQuote(text, selectedText, spot, true);
    return index === -1 ? null : {start: index, end: index + selectedText.length};
}

/**
 * Wrap the [start, end) part of the joined text into highlight spans, one span per text node
 * @param {Text[]} textNodes
 * @param {int} start
 * @param {int} end
 * @return {HTMLSpanElement[]}
 */
function spotFixWrapTextRange(textNodes, start, end) {
    const wrappers = [];
    let position = 0;
    for (const node of textNodes) {
        const nodeStart = position;
        const nodeEnd = position + node.data.length;
        position = nodeEnd;
        if (nodeEnd <= start || nodeStart >= end) {
            continue;
        }

        const from = Math.max(start, nodeStart) - nodeStart;
        const to = Math.min(end, nodeEnd) - nodeStart;
        const part = node.data.slice(from, to);
        // Markup indentation between blocks (e.g. between <li> or <p>) is not a visible text
        if (part.trim() === '' && /[\n\r\t]/.test(part)) {
            continue;
        }
        // A span inside SVG <text> or <option> would hide the text: such a part is left without a highlight
        if (!spotFixCanHoldHighlight(node.parentElement)) {
            continue;
        }

        let target = node;
        if (from > 0) {
            target = target.splitText(from);
        }
        if (to - from < target.data.length) {
            target.splitText(to - from);
        }

        const wrapper = document.createElement('span');
        wrapper.className = SPOTFIX_HIGHLIGHT_CLASS;
        target.parentNode.insertBefore(wrapper, target);
        wrapper.appendChild(target);
        wrappers.push(wrapper);
    }
    return wrappers;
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

    // Highlight wrappers are skipped the same way spotFixCalculateNodePath skips them,
    // so the path points to the same element whether highlights are on the page or not
    let node = document;
    for (let i = 0; i < path.length; i++) {
        const children = node === document ? document.children : spotFixGetCleanChildren(node);
        node = children[path[i]];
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

        // Focus returns here when the editor closes
        this.previousFocus = document.activeElement;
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
            if (keyEvent.key === 'Enter' || keyEvent.key === 'Tab') {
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
        const hadFocus = document.activeElement === input;
        this.textInput = null;
        input.remove();
        // Otherwise focus falls to the page and Escape / Ctrl+Z stop working
        if (hadFocus && this.root) {
            this.root.focus();
        }
    }

    /**
     * Escape closes the editor, Ctrl+Z undoes.
     *
     * @param {KeyboardEvent} event
     */
    handleKeydown(event) {
        if (event.key === 'Tab') {
            this.trapFocus(event);
        } else if (event.key === 'Escape') {
            event.preventDefault();
            this.close();
        } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
            event.preventDefault();
            this.undo();
        }
    }

    /**
     * Keeps Tab focus inside the editor: from the last button to the first and back.
     *
     * @param {KeyboardEvent} event
     */
    trapFocus(event) {
        const focusable = Array.from(this.root.querySelectorAll('button:not([disabled])'));
        if (!focusable.length) {
            event.preventDefault();
            return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || !focusable.includes(active))) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (active === last || !focusable.includes(active))) {
            event.preventDefault();
            first.focus();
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
        // Round outwards, so no edge row or column of the selection stays sharp
        const x = Math.floor(Math.min(x1, x2));
        const y = Math.floor(Math.min(y1, y2));
        const w = Math.ceil(Math.max(x1, x2)) - x;
        const h = Math.ceil(Math.max(y1, y2)) - y;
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
        // Transparent images: without clearing, the original would show through semi-transparent blocks
        ctx.clearRect(x, y, w, h);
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
            // A null blob (encoding failed) is passed on too: the uploader then removes the unedited original
            if (typeof onSave === 'function') {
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
        const previousFocus = this.previousFocus;
        this.previousFocus = null;
        if (previousFocus && previousFocus.isConnected && typeof previousFocus.focus === 'function') {
            previousFocus.focus();
        }
    }
}

SpotFixImageEditor.current = null;

const SPOTFIX_NATIVE_SCREENSHOT_SETTLE_DELAY = 300;
const SPOTFIX_DOM_SCREENSHOT_TIMEOUT = 8000;
// Compression of images that do not fit into the size limit: JPEG qualities, then downscaling
const SPOTFIX_IMAGE_JPEG_QUALITIES = [0.92, 0.85, 0.75];
const SPOTFIX_IMAGE_DOWNSCALE_STEP = 0.75;
const SPOTFIX_IMAGE_MIN_SIDE = 480;
const SPOTFIX_SCREENSHOT_NOTICE_TIMEOUT = 30000;
const SPOTFIX_SCREENSHOT_NOTICE_CLASS = 'spotfix-screenshot-notice';
const SPOTFIX_SCREENSHOT_CORS_ERROR = 'Unable to take a screenshot due to the site\'s security settings (CORS).';
const SPOTFIX_SCREENSHOT_TIMEOUT_ERROR = 'Unable to create a built-in screenshot: the page is too large.';
const SPOTFIX_SCREENSHOT_TRY_NATIVE = 'Take a browser screenshot instead.';
const SPOTFIX_NATIVE_SCREENSHOT_ERROR = 'Unable to take a browser screenshot.';
const SPOTFIX_NATIVE_SCREENSHOT_LABEL = 'Take browser screenshot';

/**
 * dom-to-image logs an error for every cross-origin stylesheet (e.g. Google Fonts) it cannot read
 * and for every resource it cannot download or that times out. The screenshot is not affected
 * (the resource is just empty), so these messages are muted while a render runs.
 * The browser's own CORS errors for such resources can not be muted.
 * Renders can overlap (automatic capture and the screenshot button), so the filter is shared
 * and reference-counted: the original console.error comes back when the last render settles.
 */
const spotfixDomToImageConsoleFilter = {
    activeRenders: 0,
    originalConsoleError: null,
    filteredConsoleError: null,

    /**
     * Turn the filter on for one render
     * @return {Function} release callback; calling it more than once has no effect
     */
    acquire() {
        if (this.activeRenders === 0) {
            const originalConsoleError = console.error;
            this.originalConsoleError = originalConsoleError;
            this.filteredConsoleError = function(...args) {
                if (typeof args[0] === 'string' && (
                    args[0].startsWith('domtoimage: Error while reading CSS rules') ||
                    args[0].startsWith('cannot fetch resource: ') ||
                    args[0].startsWith('timeout of '))) {
                    return;
                }
                return originalConsoleError.apply(console, args);
            };
            console.error = this.filteredConsoleError;
        }
        this.activeRenders++;

        let released = false;
        return () => {
            if (released) return;
            released = true;
            this.activeRenders--;
            if (this.activeRenders === 0) {
                // Do not overwrite a logger that someone else installed after us
                if (console.error === this.filteredConsoleError) {
                    console.error = this.originalConsoleError;
                }
                this.originalConsoleError = null;
                this.filteredConsoleError = null;
            }
        };
    },
};

/**
 * @param {string} type - MIME type
 * @return {string} file extension
 */
function spotfixImageExtension(type) {
    return type === 'image/jpeg' ? 'jpg' : 'png';
}

/**
 * Fits an image into the size limit. An image that fits is returned as it is. Otherwise it is
 * re-encoded as JPEG (transparent areas become white) with lower and lower quality, then downscaled
 * until it fits or reaches SPOTFIX_IMAGE_MIN_SIDE. If nothing fits, the smallest result is returned,
 * so the caller shows its usual size error. Never throws: on any failure the original is returned.
 *
 * @param {Blob} blob - image
 * @param {number} maxBytes
 * @return {Promise<Blob>}
 */
async function spotfixFitImage(blob, maxBytes) {
    if (!blob || blob.size <= maxBytes || maxBytes <= 0) {
        return blob;
    }
    let bitmap = null;
    const url = URL.createObjectURL(blob);
    try {
        bitmap = await new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error('SpotFix: unable to read the image'));
            image.src = url;
        });
        const width = bitmap.naturalWidth;
        const height = bitmap.naturalHeight;
        if (!width || !height) {
            return blob;
        }

        const encode = (scale, quality) => {
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(width * scale));
            canvas.height = Math.max(1, Math.round(height * scale));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
            return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
        };

        let smallest = blob;
        const keep = (result) => {
            if (result && result.size < smallest.size) {
                smallest = result;
            }
            return !!result && result.size <= maxBytes;
        };

        for (const quality of SPOTFIX_IMAGE_JPEG_QUALITIES) {
            if (keep(await encode(1, quality))) {
                return smallest;
            }
        }
        const lastQuality = SPOTFIX_IMAGE_JPEG_QUALITIES[SPOTFIX_IMAGE_JPEG_QUALITIES.length - 1];
        for (let scale = SPOTFIX_IMAGE_DOWNSCALE_STEP;
            Math.min(width, height) * scale >= SPOTFIX_IMAGE_MIN_SIDE;
            scale *= SPOTFIX_IMAGE_DOWNSCALE_STEP) {
            if (keep(await encode(scale, lastQuality))) {
                return smallest;
            }
        }
        return smallest;
    } catch (error) {
        return blob;
    } finally {
        URL.revokeObjectURL(url);
    }
}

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

        /** @type {Set<Promise>} Edited images that are still being put into the list */
        this.pendingEdits = new Set();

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
        // A previous edit of this image may still be compressing: wait for it and open the current file,
        // otherwise the editor gets the old image and the older result may overwrite the newer one.
        const openEditor = async () => {
            await this.waitForPendingEdits();
            const current = this.files.find((f) => f.id === id)?.file;
            if (current) {
                SpotFixImageEditor.open(current, (blob) => this.replaceFileWithImage(id, blob));
            }
        };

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
     * Replaces a file in the list with the edited image (PNG, or JPEG if PNG does not fit into the limits).
     * Until the replacement ends, sending waits for it (see waitForPendingEdits). If the edited image can not
     * be used, the original is removed from the list: it may contain what the user has just blurred.
     *
     * @param {string} fileId
     * @param {Blob} blob - edited PNG
     * @return {Promise<void>}
     */
    replaceFileWithImage(fileId, blob) {
        const task = this.applyEditedImage(fileId, blob)
            .catch(() => 'Unable to save the edited image.')
            .then((error) => {
                if (error && this.files.some((f) => f.id === fileId)) {
                    this.files = this.files.filter((f) => f.id !== fileId);
                    this.renderFileList();
                    this.showError(`${error} The image was removed from the attachments.`);
                }
            });
        this.pendingEdits.add(task);
        return task.finally(() => this.pendingEdits.delete(task));
    }

    /**
     * @param {string} fileId
     * @param {Blob} blob - edited PNG
     * @return {Promise<string|null>} error message, or null when the file is replaced or no longer in the list
     */
    async applyEditedImage(fileId, blob) {
        const findOld = () => this.files.find((f) => f.id === fileId)?.file;
        let oldFile = findOld();
        if (!oldFile) {
            return null;
        }
        if (!blob) {
            return 'Unable to save the edited image.';
        }
        const image = await spotfixFitImage(blob,
            Math.min(this.maxFileSize, this.maxTotalSize - this.getTotalSize() + oldFile.size));

        // The list may have changed while the image was compressed
        oldFile = findOld();
        if (!oldFile) {
            return null;
        }
        const index = this.files.findIndex((f) => f.id === fileId);
        const name = String(oldFile.name).replace(/\.[^.]+$/, '') + '.' + spotfixImageExtension(image.type);
        const newFile = new File([image], name, {type: image.type || 'image/png', lastModified: Date.now()});

        if (newFile.size > this.maxFileSize) {
            return `File "${newFile.name}" is too large. Maximum size: ${this.formatFileSize(this.maxFileSize)}.`;
        }
        if (this.getTotalSize() - oldFile.size + newFile.size > this.maxTotalSize) {
            return `Total files size exceeded. Maximum: ${this.formatFileSize(this.maxTotalSize)}.`;
        }

        this.files[index] = {id: fileId, file: newFile};
        this.clearError();
        this.renderFileList();
        return null;
    }

    /**
     * Waits until all edited images are put into the list, so the originals are never sent instead of them.
     *
     * @return {Promise<void>}
     */
    async waitForPendingEdits() {
        while (this.pendingEdits.size) {
            await Promise.all(Array.from(this.pendingEdits));
        }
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
        await this.waitForPendingEdits();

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
     * Shows an error notice at the bottom of the page: a message, a close button and action buttons.
     * Only one notice is shown at a time.
     *
     * @param {string} message
     * @param {object} [options]
     * @param {Array<object>} [options.actions] - buttons: {label: string, primary: boolean, onClick: Function}
     * @return {HTMLElement}
     */
    showScreenshotNotice(message, options = {}) {
        const {actions = []} = options;
        const cls = SPOTFIX_SCREENSHOT_NOTICE_CLASS;
        document.querySelectorAll('.' + cls).forEach((el) => el.remove());

        const notice = document.createElement('div');
        notice.className = `${cls} ${cls}--error`;
        notice.setAttribute('role', 'alert');
        // Keep the page and the widget from reacting to clicks inside the notice
        ['mousedown', 'mouseup', 'click', 'dblclick'].forEach((eventType) => {
            notice.addEventListener(eventType, (event) => event.stopPropagation());
        });

        let timer = null;
        const hide = () => {
            clearTimeout(timer);
            notice.remove();
        };

        const text = document.createElement('div');
        text.className = `${cls}__text`;
        text.textContent = message;

        const close = document.createElement('button');
        close.type = 'button';
        close.className = `${cls}__close`;
        close.title = 'Close';
        close.setAttribute('aria-label', 'Close');
        close.textContent = '×';
        close.addEventListener('click', hide);

        notice.appendChild(text);
        notice.appendChild(close);

        if (actions.length) {
            const buttons = document.createElement('div');
            buttons.className = `${cls}__actions`;
            actions.forEach((action) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = `${cls}__btn` + (action.primary ? ` ${cls}__btn--primary` : '');
                button.textContent = action.label;
                button.addEventListener('click', () => {
                    hide();
                    action.onClick();
                });
                buttons.appendChild(button);
            });
            notice.appendChild(buttons);
        }

        document.body.appendChild(notice);
        requestAnimationFrame(() => notice.classList.add(`${cls}--visible`));

        timer = setTimeout(() => {
            notice.classList.remove(`${cls}--visible`);
            setTimeout(() => notice.remove(), 300);
        }, SPOTFIX_SCREENSHOT_NOTICE_TIMEOUT);
        return notice;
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
        // Opacity too: some children (tech data checkboxes) force "visibility: visible" and would stay in the frame.
        const hiddenProps = ['visibility', 'opacity'];
        const hidden = [];
        document.querySelectorAll(`.doboard_task_widget, .${SPOTFIX_SCREENSHOT_NOTICE_CLASS}`).forEach((el) => {
            hidden.push([el, hiddenProps.map((prop) =>
                [prop, el.style.getPropertyValue(prop), el.style.getPropertyPriority(prop)])]);
            el.style.setProperty('visibility', 'hidden', 'important');
            el.style.setProperty('opacity', '0', 'important');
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
            hidden.forEach(([el, saved]) => saved.forEach(([prop, value, priority]) => {
                if (value) {
                    el.style.setProperty(prop, value, priority);
                } else {
                    el.style.removeProperty(prop);
                }
            }));
        }
    }

    /**
     * Takes a browser screenshot. Must be called right from a click.
     * If the user cancels the browser dialog, nothing is shown.
     */
    async makeNativeScreenshot() {
        if (!this.canCaptureNatively() || !this.canAddScreenshot()) {
            return;
        }
        let blob;
        try {
            blob = await this.captureNativeScreenshot();
        } catch (error) {
            // The user closed the dialog. The same error comes when the site forbids capture, that one is shown.
            const cancelled = (error?.name === 'NotAllowedError' && !/polic/i.test(error.message || '')) ||
                error?.name === 'AbortError';
            if (!cancelled) {
                this.showScreenshotNotice(SPOTFIX_NATIVE_SCREENSHOT_ERROR);
            }
            return;
        }
        await this.addScreenshotFile(blob);
    }

    /**
     * @return {boolean} true while the form this uploader was initialized for is on the page
     */
    isAttached() {
        return Boolean(this.fileList && this.fileList.isConnected);
    }

    /**
     * @return {boolean} whether one more file fits into the limits
     */
    canAddScreenshot() {
        if (!this.files || !Array.isArray(this.files) || this.files.length >= this.maxFiles) {
            console.log('SpotFix: File count limit reached.');
            return false;
        }
        if (typeof this.getTotalSize === 'function' && this.getTotalSize() >= this.maxTotalSize) {
            console.log('SpotFix: Size limit reached.');
            return false;
        }
        return true;
    }

    /**
     * @param {Blob} blob - PNG image
     */
    async addScreenshotFile(blob) {
        if (!blob) {
            return;
        }
        // Compressed only if it does not fit, otherwise validateFile shows the size error
        const image = await spotfixFitImage(blob, Math.min(this.maxFileSize, this.maxTotalSize - this.getTotalSize()));
        const now = new Date();
        const fileName = `Screenshot_${now.getHours()}-${now.getMinutes()}_${now.getDate()}_` +
            `${now.getMonth() + 1}_${now.getFullYear()}.${spotfixImageExtension(image.type)}`;
        const file = new File([image], fileName, {type: image.type || 'image/png', lastModified: Date.now()});

        if (typeof this.validateFile === 'function' && this.validateFile(file)) {
            if (this.uploaderWrapper?.style) this.uploaderWrapper.style.display = 'block';
            if (typeof this.clearError === 'function') this.clearError();
            if (typeof this.addFile === 'function') this.addFile(file);
        }
    }

    /**
     * Nodes that dom-to-image does not copy: SpotFix's own UI and iframes.
     * The whole page is copied, as on master: cutting off what is off the screen lost fixed elements
     * placed in containers below the screen (portals, modal roots) and shifted flex layouts.
     *
     * @param {Node} node
     * @return {boolean}
     */
    isSkippedInScreenshot(node) {
        if (node.classList && (node.classList.contains('doboard_task_widget') ||
            node.classList.contains(SPOTFIX_SCREENSHOT_NOTICE_CLASS) ||
            node.classList.contains('spotfix-image-editor'))) {
            return true;
        }
        return node.tagName === 'NOSCRIPT' || node.tagName === 'IFRAME';
    }

    /**
     * Renders the visible part of the page with dom-to-image.
     * The page is copied in promise callbacks, so a timer can not fire until the copying ends. That is why
     * the time limit is checked by the clock at every copied node and after the downloads (onclone):
     * once it is over, the render throws there and stops.
     *
     * @param {number} timeout - ms
     * @return {Promise<object>} {blob: Blob|null, timedOut: boolean}
     */
    async renderDomScreenshot(timeout) {
        const domtoimageLib = typeof domtoimage !== 'undefined' ? domtoimage : window.domtoimage;
        if (!domtoimageLib) {
            return {blob: null, timedOut: false};
        }

        const deadline = performance.now() + timeout;
        let timedOut = false;
        const checkTimeout = () => {
            if (timedOut || performance.now() > deadline) {
                timedOut = true;
                throw new Error('SpotFix: screenshot render timeout');
            }
        };

        let bgColor = window.getComputedStyle(document.body).backgroundColor;
        if (bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') bgColor = '#ffffff';

        const releaseConsoleFilter = spotfixDomToImageConsoleFilter.acquire();
        let render;
        try {
            render = Promise.resolve(spotfixTechRunIgnored(() => domtoimageLib.toBlob(document.documentElement, {
                bgcolor: bgColor,
                width: window.innerWidth,
                height: window.innerHeight,
                style: {
                    transform: `translate(${-window.scrollX}px, ${-window.scrollY}px)`,
                    backgroundColor: bgColor,
                },
                httpTimeout: timeout,
                onclone: checkTimeout,
                filter: (node) => {
                    checkTimeout();
                    return !this.isSkippedInScreenshot(node);
                },
            })));
        } catch (error) {
            render = Promise.reject(error);
        }
        // The filter is released only when the render really ends, even if it outlives the limit
        const result = render.then((blob) => (blob && blob.size >= 100 ? blob : null), () => null);
        result.then(releaseConsoleFilter);

        let timer = null;
        const limit = new Promise((resolve) => {
            timer = setTimeout(() => {
                timedOut = true; // stops the render at its next check
                resolve(null);
            }, timeout);
        });
        const blob = await Promise.race([result, limit]);
        clearTimeout(timer);

        return blob ? {blob, timedOut: false} : {blob: null, timedOut};
    }

    /**
     * Takes a screenshot with dom-to-image. The render is stopped after SPOTFIX_DOM_SCREENSHOT_TIMEOUT,
     * so the page never hangs longer than that.
     *
     * @param {boolean} manual - true for the screenshot button: if the render fails or runs out of time,
     *                           an error is shown with a button for a browser screenshot (where the browser
     *                           has one). The automatic screenshot (false) shows nothing then.
     */
    async makeScreenshot(manual = true) {
        if (!this.canAddScreenshot()) {
            return;
        }
        const {blob, timedOut} = await this.renderDomScreenshot(SPOTFIX_DOM_SCREENSHOT_TIMEOUT);
        // The form was closed or replaced while the page was rendered: the screenshot belongs to nothing now
        if (!manual && !this.isAttached()) {
            return;
        }
        if (blob) {
            await this.addScreenshotFile(blob);
            return;
        }
        if (!manual) {
            return;
        }
        const canCaptureNatively = this.canCaptureNatively();
        let message = timedOut ? SPOTFIX_SCREENSHOT_TIMEOUT_ERROR : SPOTFIX_SCREENSHOT_CORS_ERROR;
        if (canCaptureNatively) {
            message += ' ' + SPOTFIX_SCREENSHOT_TRY_NATIVE;
        }
        const actions = canCaptureNatively ?
            [{label: SPOTFIX_NATIVE_SCREENSHOT_LABEL, primary: true, onClick: () => this.makeNativeScreenshot()}] :
            [];
        this.showScreenshotNotice(message, {actions});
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
            <textarea id="doboard_task_widget-description" class="doboard_task_widget-field" name="description" placeholder="Describe the issue." required></textarea>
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
                        <button id="doboard_task_widget-register_only_button" class="doboard_task_widget-submit_button doboard_task_widget-hidden" style="margin-top: 8px; width: 100%;">Sign up &amp; Send</button>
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
            <span class="doboard_task_widget-menu-version">{{spotfixVersion}}</span>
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
            <span class="doboard_task_widget-menu-version">{{spotfixVersion}}</span>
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
        return `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="14" fill="none" viewBox="0 0 8 14"><path stroke="#252A2F" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 13 1 7l6-6"/></svg>`;
    }

    static chevronBackDark() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="14" fill="none" viewBox="0 0 8 14"><path stroke="#252A2F" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 13 1 7l6-6"/></svg>`;
    }

    static buttonCloseScreen() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 22 22"><path fill="#40484F" d="M15.97 4.97a.75.75 0 1 1 1.06 1.06L12.06 11l4.97 4.97a.75.75 0 1 1-1.06 1.06L11 12.06l-4.97 4.97a.75.75 0 1 1-1.06-1.06L9.94 11 4.97 6.03a.75.75 0 1 1 1.06-1.06L11 9.94z"/></svg>`;
    }

    static buttonSendMessage() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="none" viewBox="0 0 30 30"><circle cx="15" cy="15" r="15" fill="#22A475"/><g stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.667" clip-path="url(#clip0_458_94)"><path d="m22.334 7.667-9.167 9.166m9.167-9.166L16.5 24.333l-3.333-7.5-7.5-3.333z"/></g><defs><clipPath id="clip0_458_94"><path fill="#fff" d="M4 6h20v20H4z"/></clipPath></defs></svg>`;
    }

    static buttonPaperClip() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="#707A83" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.714" d="m21.44 11.05-9.19 9.19a6.003 6.003 0 1 1-8.49-8.49l9.19-9.19a4.002 4.002 0 0 1 5.66 5.66l-9.2 9.19a2.001 2.001 0 1 1-2.83-2.83l8.49-8.48"/></svg>`;
    }

    static logoDoBoardGreen() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#1C7857" fill-rule="evenodd" d="M12.344 0H0v24h12.344c15.542 0 15.542-24 0-24M7.04 24C3.18 24 .05 20.776.05 16.8s3.13-7.2 6.99-7.2 6.99 3.224 6.99 7.2S10.9 24 7.04 24" clip-rule="evenodd"/></svg>`;
    }

    static logoDoBoardWrap() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="71" height="72" fill="none" viewBox="0 0 71 72"><path fill="#1C7857" d="M.113 71.118.11 35.885a35.214 35.214 0 1 1 35.206 35.198z"/><path fill="#fff" fill-rule="evenodd" d="M37.515 20H19v36h18.515c23.313 0 23.313-36 0-36m-7.954 36c-5.791 0-10.485-4.835-10.485-10.8S23.77 34.4 29.56 34.4s10.485 4.835 10.485 10.8S35.352 56 29.561 56" clip-rule="evenodd"/></svg>`;
    }

    static iconSpotPublic() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#252A2F" d="M12 3c-4.828-.038-9.03 4.004-9 9-.082 5.81 5.717 10.258 11.306 8.7C24.356 17.804 22.568 3.271 12 3m5.25 11.965c-.29 2.05-1.29 3.505-2.424 4.52a7 7 0 0 1-.53.175c-.14-2.375-1.2-2.74-2.235-3.1-1.329-.336-2.065-1.268-2.1-2.54-.07-.625-.14-1.275-.82-1.73-.71-.47-1.325-.515-1.87-.56-.645-.05-1.115-.085-1.555-.855-.9-1.57.19-3.625 1.57-5.335A8 8 0 0 1 12 4c.853-.096 2.02.339 2.265 1.08.31.842-1.162 1.528-1.49 2.31-.315.63-.125 1.105.015 1.45.13.32.135.38.035.485-.27.265-.67.1-1.3-.19-.635-.29-1.355-.62-2.105-.37-1.692.534-1.41 2.431.08 2.485.445-.004 1.328-.268 1.655-.015.04.035.095.1.095.265.073 1.116 1.423 1.199 2.36.725.84-.42.94-.32 1.715.45.755.879 2.158.87 1.925 2.29"/></svg>`;
    }

    static iconSpotPrivate() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#252A2F" d="M12 3c-4.828-.039-9.03 4.003-9 9-.082 5.81 5.717 10.257 11.306 8.7C24.356 17.803 22.568 3.27 12 3m5.25 11.965c-.29 2.05-1.29 3.505-2.424 4.52a7 7 0 0 1-.53.175c-.14-2.375-1.2-2.74-2.235-3.1-1.329-.336-2.065-1.269-2.1-2.54-.07-.625-.14-1.275-.82-1.73-.71-.47-1.325-.515-1.87-.56-.645-.05-1.115-.085-1.555-.855-.9-1.57.19-3.625 1.57-5.335A8 8 0 0 1 12 4c.853-.097 2.02.339 2.265 1.08.31.842-1.162 1.527-1.49 2.31-.315.63-.125 1.105.015 1.45.13.32.135.38.035.485-.27.265-.67.1-1.3-.19-.635-.29-1.355-.62-2.105-.37-1.692.534-1.41 2.43.08 2.485.445-.004 1.328-.269 1.655-.015.04.035.095.1.095.265.073 1.115 1.423 1.198 2.36.725.84-.42.94-.32 1.715.45.755.878 2.158.87 1.925 2.29"/><path stroke="#fff" stroke-width="1.5" d="m4.5 20.5 17-16"/><path stroke="#252A2F" stroke-width="1.5" d="m3.088 19.852 18-16.8"/></svg>`;
    }

    static iconSpotWidgetWrapPencil() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg>`;
    }

    static iconLinkChain() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 18 18"><path stroke="#707A83" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.25 5.25h2.25a3.75 3.75 0 0 1 0 7.5h-2.25m-4.5 0H4.5a3.75 3.75 0 1 1 0-7.5h2.25M6 9h6"/></svg>`;
    }

    static iconLinkChainDark() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="#252A2F" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.25 5.25h2.25a3.75 3.75 0 0 1 0 7.5h-2.25m-4.5 0H4.5a3.75 3.75 0 1 1 0-7.5h2.25M6 9h6"/></svg>`;
    }

    static iconCrossedLinkChain() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 18 18"><path fill="#707A83" d="M13.666 5.394c.55.153 1.037.387 1.45.75 1.178 1.038 1.617 2.342 1.207 3.851s-1.444 2.419-2.987 2.706c-.716.133-1.447.067-2.17.048-.428-.01-.706-.375-.68-.799.023-.39.348-.684.766-.687.485-.002.97.002 1.456 0 1.134-.006 2.113-.848 2.238-1.924.14-1.205-.577-2.24-1.738-2.513-.282-.066-.569-.05-.855-.053a.14.14 0 0 0-.109.042c-.475.475-.951.948-1.463 1.458h.717c.158 0 .316-.003.474.001.428.01.75.328.754.739.004.416-.324.746-.76.749q-1.255.007-2.508 0a.35.35 0 0 0-.275.113q-.84.847-1.686 1.687c-.061.061-.09.108-.058.206.167.495-.167.998-.695.982-.355-.011-.575.13-.807.365-1.032 1.051-2.078 2.088-3.121 3.128-.343.342-.838.338-1.13 0a.75.75 0 0 1-.026-.952q.056-.068.12-.128Q8.45 8.493 15.117 1.82c.23-.23.488-.343.806-.253a.744.744 0 0 1 .375 1.184c-.05.064-.11.12-.168.178zm-7.759-.121c.263 0 .526-.003.79 0 .464.006.79.323.785.76-.003.426-.332.737-.786.739H5.259c-.976.004-1.818.596-2.134 1.498-.321.915-.035 1.899.738 2.513.091.072.102.107.015.19-.282.27-.564.544-.829.832-.118.127-.183.11-.3.005-1.934-1.716-1.557-4.874.73-6.093a3.9 3.9 0 0 1 1.92-.445q.255.002.509 0"/><path fill="#707A83" d="M6.567 8.286c-.382.38-.74.733-1.091 1.091-.08.082-.11.064-.157-.027-.217-.427.047-.99.52-1.058.227-.033.463-.006.728-.006"/></svg>`;}

    static iconEllipsesMore() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 22 22"><path fill="#40484F" fill-rule="evenodd" d="M10.999 15.75a1.667 1.667 0 1 1-.001 3.333 1.667 1.667 0 0 1 .001-3.333m0 1.5a.17.17 0 0 0-.167.167c0 .092.075.166.167.166a.167.167 0 0 0 0-.333m0-7.916a1.667 1.667 0 1 1-.001 3.333 1.667 1.667 0 0 1 .001-3.333m0 1.5a.167.167 0 0 0-.167.167c0 .092.075.166.167.166a.167.167 0 0 0 0-.333m0-7.918a1.667 1.667 0 1 1-.001 3.333 1.667 1.667 0 0 1 .001-3.333m0 1.5a.17.17 0 0 0-.167.167c0 .092.075.166.167.166a.167.167 0 0 0 0-.333" clip-rule="evenodd"/></svg>`;
    }

    static iconAvatar() {
        return `<svg xmlns="http://www.w3.org/2000/svg" aria-label="xxlarge" viewBox="0 0 128 128"><circle cx="64" cy="64" r="64" fill="#c1c7d0"/><path fill="#fff" d="M103 102.139C93.094 111.92 79.35 118 64.164 118c-15.358 0-29.235-6.232-39.164-16.21V95.2C25 86.81 31.981 80 40.6 80h46.8c8.619 0 15.6 6.81 15.6 15.2zM63.996 24C51.294 24 41 34.294 41 46.996 41 59.706 51.294 70 63.996 70 76.7 70 87 59.706 87 46.996 87 34.294 76.699 24 63.996 24"/></svg>`;
    }

    static iconEye() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#252A2F" d="M16.22 15.025c-.008 2.336-1.917 4.24-4.249 4.238-2.342-.003-4.258-1.93-4.242-4.268.015-2.338 1.932-4.238 4.26-4.225 2.339.013 4.238 1.923 4.23 4.255"/><path fill="#252A2F" d="M5.065 9.77c-.411-.713-.815-1.406-1.212-2.103-.182-.319-.142-.66.09-.909.221-.237.594-.317.877-.149.14.083.267.218.352.36.37.613.722 1.238 1.08 1.858l.13.212a12.9 12.9 0 0 1 4.844-1.272c0-.742-.002-1.466 0-2.19.001-.381.207-.668.536-.763.488-.14.953.208.96.73.007.648.001 1.295.001 1.942v.28c1.7.113 3.31.524 4.85 1.276.12-.21.236-.41.353-.611.288-.5.574-1 .867-1.497.234-.397.672-.525 1.04-.31.369.213.48.656.255 1.055-.354.624-.716 1.242-1.074 1.863l-.117.216c.447.346.91.654 1.314 1.027.778.719 1.529 1.469 2.28 2.217.3.3.279.765-.014 1.051a.736.736 0 0 1-1.05-.01c-.548-.532-1.076-1.085-1.627-1.615-1.998-1.927-4.389-3.004-7.156-3.153-3.305-.178-6.17.902-8.556 3.213-.516.498-1.017 1.011-1.524 1.52-.207.208-.45.308-.742.238-.56-.132-.78-.823-.37-1.236 1.115-1.121 2.174-2.306 3.524-3.168.025-.016.047-.038.089-.072"/></svg>`;
    }

    static iconDoor() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#252A2F" d="M22.929 10.734a.9.9 0 0 0-.2-.299l-2.748-2.749a.917.917 0 0 0-1.296 1.296l1.185 1.186h-5.12a.916.916 0 1 0 0 1.833h5.12l-1.186 1.185a.916.916 0 1 0 1.297 1.296l2.749-2.749a.92.92 0 0 0 .199-1"/><path fill="#252A2F" d="M16.582 13.833a.916.916 0 0 0-.916.917v4.583h-3.667V4.667a.92.92 0 0 0-.654-.879l-3.183-.955h7.504v4.584a.916.916 0 1 0 1.833 0v-5.5A.916.916 0 0 0 16.582 1H1.916c-.033 0-.063.014-.095.017a.9.9 0 0 0-.388.136c-.02.013-.045.014-.065.028-.007.006-.01.016-.017.022a.9.9 0 0 0-.244.29c-.013.024-.015.05-.025.076-.03.07-.062.138-.073.215-.004.027.004.053.003.08-.001.018-.013.034-.013.053V20.25c0 .437.309.813.737.898l9.167 1.834q.09.018.18.018a.916.916 0 0 0 .916-.917v-.916h4.583a.917.917 0 0 0 .917-.917v-5.5a.916.916 0 0 0-.917-.917"/></svg>`;
    }

    static iconPlus() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 22 22"><path fill="#40484F" d="M11.001 3.834a.75.75 0 0 1 .75.75v5.666h5.666a.75.75 0 0 1 0 1.5h-5.666v5.667a.75.75 0 0 1-1.5 0V11.75H4.584a.75.75 0 0 1 0-1.5h5.667V4.584a.75.75 0 0 1 .75-.75"/></svg>`;
    }

    static iconMaximize() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 22 22"><path fill="#40484F" d="M8.637 12.304a.75.75 0 0 1 1.06 1.06L4.562 18.5H8.25a.75.75 0 0 1 0 1.5H2.76l-.032-.002a.8.8 0 0 1-.269-.057q-.01-.003-.02-.01a.7.7 0 0 1-.22-.15.8.8 0 0 1-.136-.193c-.008-.017-.02-.033-.026-.05A.8.8 0 0 1 2 19.25v-5.5a.75.75 0 0 1 1.5 0v3.69zM19.25 2q.067 0 .132.012l.016.003.04.011q.05.012.098.03.044.021.083.045.087.047.161.119.082.085.133.187.016.027.03.056A.8.8 0 0 1 20 2.75v5.5a.75.75 0 0 1-1.5 0V4.56l-5.137 5.137a.75.75 0 0 1-1.06-1.06L17.439 3.5H13.75a.75.75 0 0 1 0-1.5z"/></svg>`;
    }

    static iconMinimize() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 22 22"><path fill="#40484F" d="M9.167 12.084q.111.002.213.034.037.009.074.022l.05.027q.105.051.193.137a.8.8 0 0 1 .127.176q.02.033.034.067a.8.8 0 0 1 .059.287v5.5a.75.75 0 0 1-1.5 0v-3.69L3.28 19.781a.75.75 0 0 1-1.06-1.06l5.136-5.137h-3.69a.75.75 0 0 1 0-1.5zM18.72 2.22a.75.75 0 0 1 1.06 1.06l-5.136 5.136h3.689a.75.75 0 1 1 0 1.5h-5.49l-.03-.001a1 1 0 0 1-.128-.015l-.038-.01a.74.74 0 0 1-.344-.193.8.8 0 0 1-.13-.18q-.017-.03-.033-.063a.8.8 0 0 1-.057-.288v-5.5a.75.75 0 0 1 1.5 0v3.69z"/></svg>`;
    }

    static iconMarker() {
        return `<svg xmlns="http://www.w3.org/2000/svg"><image width="100%" height="100%" href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAMwElEQVR4AeydX2wcRx3Hf3P+m9hx4z9t0lS2U5FGgpSEOAFREKKBSiW0IChqH0AgQEFU0FIeEKgSLzzwEB55AOWhLxQJAaIpghbSVrRvICFVyQMVaqI2thM7se/893x/nLubznd9Y5/vdvf2z+zd7N5Y99vZnZ2dm9/397mZ2d3zXopa8Mcvf+9//PI5btmVc/P8T0922b0t55xlcnxGGIct5fhVu3ImT50CkQLAOTEEnYh/ZLvJnA7S0btK/P/f3bedJ1ZE8PuW8lQRq+PCrBcnOgIQ3uS828owC+UKRAYAgk9XziGg9o0upNYkBNXgF+wLEh3P0x0DgZM64fIjAaBp8GWbAcHchTHxyXcMvixqIJBKqE2VA+A5+NKPhf8uskrT+FulDQSWDEoXSgHwHfyqK8PXniUDQVWMFifKAAgafOmvXwjEvMH2TELWZ1JvCigBIGzwZVP9QCDmDSUzMZTK+U/lEaEBUBV82SA/EJg5gVQteBoKANXBl24YCKQS0aeBAYgq+NJlA4FUIto0EABRB1+6bCCQSkSX+gagVcGXLhsIpBLRpL4AaHXwpcsGAqmE+tQzAO0KvnTZQCCVUJt6AqDdwZcuGwikEsHT+iObAqBL8GXDtyAoyk3X1FwncJXH2ukKAIK/8dYTzrd0rSpavxi+9oy5d6BIdkcAEPz0Xx+p9A8OKXortdUMmxtISgR1BADBxztUSneQaGkGgvBhsQXg9kuff0hWvZ5Oy1Ut0y0IzJwgaHBsAUil2FdlhZVymQrr63JTy3TYmhMYCIIExxYARuzftZVlMxkqZOMAgflmUW3cvKzbAjD2ldcv1h+cTccBAvPNovq4yW2n1BYAq3C565CV1iwMBDViJGTVEYC7v3Zpnvf03lvvpwWB9nMC0xPUx81p2xEAHHDPY6/esoUAcwIDASSKvbkCAO9Wv/jK8s2P/hGru8yaGBoIdmkSxw1XAK5y3rc2S4VyzwgZCOIY3uZtdgRABl9WEXcIyPq3Q+mNc9ppN5AcAcAnv16mOEMw8u73691x3O4kCGwBeHuaP+KkTpwhGJo97+RWQ35SIGhwrC7DFoAKo0fryu3ajCsE3flr4jZybpcvbhudAIEtAIzoDTdhsC+uEOx//3k037MlHQJbAE5NsEteFIojBKzsvQeQGiQZAlsA4DjvpgGkzSyOEOxd/HMztxr2JxUCRwBOH2K5pELQv/xaQ4C9ZCQRAkcAIEiSIYB/QSxpELgCAIEAQXcvDZKHvzgOBx7caiiSJAiaAgDvTxxkG4kbDngZrgU23SHw6pgnAFAZeoIkQcB4+C+7JgECzwAkDQKe6odLoS3uEPgCAGqhJzBzAiixY3GGwDcAcDuRcwI4FsLiCkEgAKATeoLYzglYNA8YiyMEgQGQEMRxOMiNbf/bA9xQanGDIBQAUC6Ow0Fh2PVmJ9wKZXGCIDQAUCpOw0G58YvOcEG5tQsCv44oAQBvGhcIViZ/gea2xOIAgTIAoCggUDEnyK2soDrlttj3MDHGlNfrVqHuECgFAEKomBMAgJVb86hOmZV5Dy3u/4ay+vxUpDMEygGAMOgJwp4ilgpFSl+/TpVSCVWGsmw6TVdGf0MH7gpVTaiDdYUgEgCgFCDwMxzcOP4XHNZgSzduUGZmhsp3/F+7R0+SFhC9e/Qi9YhT/9Z2/g2uaPnLJ5EBAPf9DAeV7iGamXqdeKoPh+4yXqnQ8s2bVo+wMj9PxY2NXfvlBp5lgKBnpqetsmv5fqtO7L9vGMv2m249QaQAQG4/PQHKz37s77Q08WOs2lqpWKT1xUUrwPh019rS7CwBAM45LTzwK5o79qJVxwHNHnOkEwSRA4AI+OkJUD479pj1yV2aeA6bPoxR+v6fW8cW9p20jtsnbvrt6bVWtVqohiCocy0BAI3z2xPgmOzY41YwMTQsHvkl5UY+RyVcyGFbzS71HqSN0UfFp/18tdxrlBv+LA61bFAEf9TTd5ms4i1f6ADBlpItch09gdeJYX2T8kOfoPTh52nuwd/RzMlLVsDnHnyRMpM/ocK+qfridPc+ojGNgy8b3G4IWgoAnAYETqeIe3tpAWXCWEp4dHiMaKBxLhmm2kiPbScEQq5IfbOt3Gk4yG3SPWLM3rhXnK/7vWDXJTwZHyGaEGb7pppntgsCIVt7lEFPYDccrBdoQIBQnhwlwicZM/g9PY1tBCD4lB+8a6scgg8IGkvGJ6cdELQNAIQFENgNB6t56lqqnurvETN4XMEDDLUGQDDO99vAgbrjaLki0dAs3RGnsS27ZtVWABAkDAd2EKzliZarEKBc0g3BX6g+ivHtWaq0CoK2A4DAOkEgeoKOgKA2+NADBgiQNrOw+7UAAE50KgR2wYceGO4yOXFJExsRmjYAwMdOg8At+NADJiCoDgzYUm9aAQD3OgUCL8GHHsIGl3L8XyKN5KUdAPAy6RD4CD7kIE50JpPlX7A2FC+0BAA+JhUCv8GHFpal6B9WqnihLQDwM2kQBA4+xBAm5gPTIlH60hoAeJoUCMIGH1oIm8hyfkCkyl7aAwBP4w6BouBDCirk6T2sqLJYAABn4wqByuBDB3GNeO+bXFw7xYYCiw0A8DVuEKgOPjSAncjRC0hVWKwAgMNxgSCq4EMDzuhbSFVY7ACA07pDEGXw4b9KiyUAEEBXCFoV/LUCPwodwlpsAYDjukHQquDD980KPYE0rMUaADivCwStDD78FoH7NNKwJuoJW0X7j283BK0Mfo3aH65ZD7yaCADgfbsgaFPwcYOo4XcdoYNfSwwAcLzVELQr+PBV2B5hoV+JAgBqtAqCNgcfriqxxAEAVaKGICnBh1aJBACORQVBkoIPnRILAJxTDUHSgg+NEg0AHFQFQRKDD30SDwCcDAuBDsGHH1FYRwAA4YJCkOTgQ5eOAQDO+oVA9+AvbPCz8CuMdRQAEMorBLoHH750p+hnSMNYxwEAsZpBEIfgww/Oaed5OMgIYB0JAHRygmBmmdPlmxUU2WX4X71dGZpszHG+N0xTOhYAiAYIah9SsZLndH2pQotZTnNrOxDoGnz40JenfyINah0NAESTD6lA8KeXd4IOCGbEts7BR/uFfUZY4FfHAwDl0BNkrrA+rNfaxHCK5qJ5cHnt27iue9mZ2eCveilnV8YAUFXlqafY5uBM1zYEJw51WXs2S0TTaWtV3wWjs1c53267n4YaAGrUkhDI4MtdXKxcFxBsFMWKpq/RAq0GaZoBoE41QDA1Tra6LK5v9QblnalC3dHt2xSnhH1LBX7ebwtsHfVbSdLKM8b4qQnGiDd+qtAbzC5tgZDf1MtzXqGfzuf5YT+tMgC4qHVqku1nRH+wK8JF5u01IgwN0xmilRyRDj1DL6f3Oeee4+q5oPC3I19TE+zrxOgBN+dF92sBgJ4BQLjZjIBlXpxZ4BF4mGC61Rt031Keyl6PNQB4UOrUOLuGIUH0Br/1UNy1SEV0HUVxZoFH4OEUU8KC+YXY5Xqsn52ZHM96KW8A8KJStYzoDX5ggcDo19UsZQnOMHC6CUPPoKDigfQGv9WsHgNAM4Vs9k+Ns+cAAh+k/UR0QZiy8wL0AugZMK/A0CLqDvwS09gDoid40q0CA4CbOk32nR5hqwKEp4V1CWO11sNpRAwZ94n0Q3c4HUsxOlOp0DkRFPQe7zSpmhB8QIChoVlZt/3ifQdc97vtNPuCK3B8ki2LIWNOpO99cpK9c3KcvfXxw+yFau9xTMIiTt3wHz6ON3QwNGCegJ7Bb2tYZZP2X/nRS27HmR7ATZ0W7Dt9mM0LGM4KY+K6w5ed3hJzg6KPX85jvEjD135I1J9f5f951vFnswwAToq3IV9cd/hbFYRv2r39/CqRfIy+3X6Zh0/+8NVn5KYrBAaAHZm0WRMg/L4KwvX6RuEx+gChPl9uW8HHJ19myNShJzAASIE0TAUI94th4en6pmEouLFcn0vkGHyq/tlAYACoaqNLUt8OAcGF7k1qeDhkSVzrw1VFWZ5VCltjvsxwSusgMAA4CaVR/okjbGHK5g4lririDGF6oUjlN75EhXVPF/92zQkMABoF2q0pTN6hJNr1rQRWKdL45cetQ7OZtG8IDACWdPFZiMlhv7gmcLva4owMfnWb/EKQ4tlXDvKVi9xYfDQ4NfTygamhl0nY6MinviNjv536gSBFpc357SPNSuwUSPXupTAQmCEgdiFvbHAYCAwAjXrGMicoBAYATcKtohlBIDAAqFBeozr8QmAA0Ch4qpriBwIDgCrVNavHKwQGAM0Cp7I5XiAwAKhUXMO6mkFgANAwaKqb5AaBAUC12prWZ0Hw0LcbWpcizh9uyDUZLVOglW+U6hugkVoIOJ35AAAA//82+rYoAAAABklEQVQDAHW6rCby9TYeAAAAAElFTkSuQmCC"/></svg>`;
    }

    static iconPublic() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" fill="none" viewBox="0 0 19 19"><path fill="#707A83" d="M9.188 0C4.258-.039-.03 4.075 0 9.16c-.085 5.912 5.835 10.44 11.54 8.854C21.799 15.066 19.974.276 9.188 0m5.359 12.177c-.296 2.087-1.317 3.567-2.476 4.6a7 7 0 0 1-.54.178c-.144-2.417-1.226-2.788-2.282-3.154-1.356-.342-2.107-1.292-2.144-2.585-.071-.636-.143-1.298-.837-1.761-.724-.478-1.352-.524-1.909-.57-.658-.05-1.138-.087-1.587-.87-.919-1.598.194-3.69 1.603-5.43a8.17 8.17 0 0 1 4.813-1.567c.87-.098 2.062.345 2.312 1.1.317.856-1.187 1.554-1.521 2.35-.322.641-.128 1.125.015 1.476.133.325.138.386.036.493-.276.27-.684.102-1.327-.193-.648-.295-1.383-.631-2.149-.377-1.727.544-1.44 2.474.082 2.53.454-.005 1.356-.274 1.69-.016.04.036.096.102.096.27.075 1.135 1.452 1.22 2.41.738.857-.428.959-.326 1.75.458.77.894 2.203.885 1.965 2.33"/></svg>`
    }

    static iconPublicSmall() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 14 14"><path fill="#BBC7D1" d="M6.75 0C3.13-.029-.021 3.003 0 6.75c-.061 4.357 4.288 7.693 8.48 6.525C16.016 11.103 14.675.203 6.75 0m3.938 8.974a5.47 5.47 0 0 1-1.819 3.39 5 5 0 0 1-.397.131c-.105-1.781-.9-2.055-1.676-2.325-.997-.252-1.549-.951-1.575-1.905-.053-.469-.105-.956-.615-1.297-.533-.353-.994-.387-1.403-.42-.484-.038-.836-.064-1.166-.642-.675-1.177.142-2.718 1.177-4A6 6 0 0 1 6.751.75c.64-.072 1.515.254 1.698.81.234.632-.871 1.146-1.117 1.733-.236.472-.094.828.011 1.087.098.24.101.285.026.364-.202.199-.502.075-.975-.143-.476-.217-1.016-.465-1.578-.277-1.27.4-1.058 1.823.06 1.864.333-.003.996-.202 1.24-.012.03.027.072.075.072.2.055.836 1.067.898 1.77.543.63-.315.705-.24 1.286.337.567.66 1.62.653 1.444 1.718"/></svg>`
    }

    static iconLockSmall() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="15" fill="none" viewBox="0 0 12 15"><path fill="#BBC7D1" d="M6 0a3.75 3.75 0 0 1 3.75 3.75V6A2.25 2.25 0 0 1 12 8.25v4.5A2.25 2.25 0 0 1 9.75 15h-7.5A2.25 2.25 0 0 1 0 12.75v-4.5A2.25 2.25 0 0 1 2.25 6V3.75A3.75 3.75 0 0 1 6 0m0 9a1.5 1.5 0 0 0-1.496 1.387L4.5 10.5A1.5 1.5 0 1 0 6 9m0-7.5a2.25 2.25 0 0 0-2.25 2.25V6h4.5V3.75A2.25 2.25 0 0 0 6 1.5"/></svg>`
    }

    static iconLockDark() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 18 18"><path fill="#707A83" d="M9 1.5a3.75 3.75 0 0 1 3.75 3.75V7.5A2.25 2.25 0 0 1 15 9.75v4.5a2.25 2.25 0 0 1-2.25 2.25h-7.5A2.25 2.25 0 0 1 3 14.25v-4.5A2.25 2.25 0 0 1 5.25 7.5V5.25A3.75 3.75 0 0 1 9 1.5m0 9a1.5 1.5 0 0 0-1.496 1.387L7.5 12A1.5 1.5 0 1 0 9 10.5M9 3a2.25 2.25 0 0 0-2.25 2.25V7.5h4.5V5.25A2.25 2.25 0 0 0 9 3"/></svg>`}

    static iconPublicDark() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 18 18"><path fill="#707A83" d="M6.75 0C3.13-.029-.021 3.003 0 6.75c-.061 4.357 4.288 7.693 8.48 6.525C16.016 11.103 14.675.203 6.75 0m3.938 8.974a5.47 5.47 0 0 1-1.819 3.39 5 5 0 0 1-.397.131c-.105-1.781-.9-2.055-1.676-2.325-.997-.252-1.549-.951-1.575-1.905-.053-.469-.105-.956-.615-1.297-.533-.353-.994-.387-1.403-.42-.484-.038-.836-.064-1.166-.642-.675-1.177.142-2.718 1.177-4A6 6 0 0 1 6.751.75c.64-.072 1.515.254 1.698.81.234.632-.871 1.146-1.117 1.733-.236.472-.094.828.011 1.087.098.24.101.285.026.364-.202.199-.502.075-.975-.143-.476-.217-1.016-.465-1.578-.277-1.27.4-1.058 1.823.06 1.864.333-.003.996-.202 1.24-.012.03.027.072.075.072.2.055.836 1.067.898 1.77.543.63-.315.705-.24 1.286.337.567.66 1.62.653 1.444 1.718"/></svg>`}

    static iconMute() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#252A2F" d="M16.005 14.65c.433-.55.763-1.134.881-1.818.2-1.157.017-2.228-.702-3.184-.305-.406-.287-.907.026-1.269a1.01 1.01 0 0 1 1.212-.233c.172.087.297.224.41.375.768 1.03 1.117 2.194 1.123 3.468.006 1.299-.34 2.488-1.122 3.538-.109.145-.225.285-.39.363-.134.062-.083.108-.012.178.283.278.569.555.841.845.12.127.175.143.283-.021a8.1 8.1 0 0 0 1.21-2.96c.41-2.122.188-4.166-.814-6.103a7.4 7.4 0 0 0-.725-1.113c-.394-.51-.34-1.104.129-1.468.455-.354 1.062-.246 1.454.256 1.251 1.606 1.908 3.441 2.09 5.456.192 2.133-.154 4.17-1.129 6.09a7 7 0 0 1-.764 1.225c-.142.176-.114.266.038.411a66 66 0 0 1 1.605 1.602c.545.563.322 1.455-.413 1.668-.383.111-.723.014-1.007-.269l-1.125-1.124C13.527 14.986 7.954 9.406 2.368 3.838c-.604-.602-.393-1.532.343-1.744.413-.119.76.009 1.06.31 1.137 1.144 2.283 2.28 3.418 3.427.148.15.297.195.504.217.669.07 1.186-.171 1.695-.597 1.271-1.065 2.585-2.079 3.878-3.119.347-.28.717-.374 1.127-.183.42.196.579.553.578 1.007-.003 3.405 0 6.811-.006 10.217 0 .17.05.288.171.404.298.285.583.584.869.873M2.003 12.017V9.05c0-.91.35-1.66 1.018-2.272.118-.108.184-.127.314.003q5.755 5.766 11.52 11.522a.37.37 0 0 1 .117.286c-.005.787-.002 1.574-.002 2.36 0 .428-.176.759-.564.946-.396.191-.77.12-1.11-.154-1.41-1.13-2.824-2.255-4.23-3.39a1.43 1.43 0 0 0-.96-.345c-1.02.014-2.04.007-3.062.005-1.724-.005-3.029-1.3-3.04-3.024-.006-.99-.001-1.98-.001-2.969"/></svg>`}

    static iconHighlight() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#252A2F" d="M14.936 3a.75.75 0 0 0-.518.22L4.87 12.766a.75.75 0 0 0-.055.995L3.22 15.356a.75.75 0 0 0-.22.53v2.121a.75.75 0 0 0 .75.75h2.121a.75.75 0 0 0 .53-.22l1.591-1.59.062.061a.75.75 0 0 0 1.059 0l9.546-9.545a.75.75 0 0 0 0-1.06L15.48 3.22a.75.75 0 0 0-.542-.22zm.014 1.81 2.121 2.123-8.486 8.485-.025-.024-.036-.038-2.06-2.06zm-2.146 10.94a.75.75 0 0 0-.53.22l-3.75 3.75a.75.75 0 0 0 .53 1.28H20.25a.75.75 0 0 0 .75-.75V16.5a.75.75 0 0 0-.75-.75z"/></svg>`}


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
        return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none" viewBox="0 0 64 64"><g clip-path="url(#clip0_20762_37355)"><path fill="#FEB01F" d="M48.65 64H15.102a.46.46 0 0 0-.235-.063c-3.34-.276-5.274-2.336-6.544-5.206-.381-.864-.498-1.787-.498-2.739.008-15.961.02-31.921-.005-47.883-.005-3.257 2.282-6.575 5.588-7.735.77-.27 1.595-.293 2.4-.295C22.935.064 30.062.071 37.19.072c.182 0 .377-.055.543.072.265.455.234.958.235 1.453q.002 7.695 0 15.39 0 1.564 1.594 1.565 7.008.002 14.016-.001c.685 0 1.37 0 2.047.126.303.105.383.35.403.639.022.331.02.665.02.996 0 11.829-.036 23.657.025 35.485.017 3.264-2.175 6.59-5.23 7.812-.705.282-1.466.23-2.191.392z"/><path fill="#FEC863" d="M37.665.154c.335.149.527.457.767.707q8.441 8.802 16.878 17.608c.113.119.217.25.325.375H38.512c-.829 0-.83-.001-.83-.816V1.088c0-.312-.01-.624-.014-.934z"/><path fill="#FEFEFE" d="M21.623 4.695c.872 0 1.745.02 2.617-.009.442-.014.577.147.562.575-.029.727.015 1.455-.017 2.182-.018.425.145.535.542.525.83-.023 1.661-.015 2.493-.003.73.008 1.003.29 1.017 1.027.008.52.011 1.038-.002 1.558-.018.653-.307.945-.962.955a72 72 0 0 1-2.616-.002c-.357-.008-.474.12-.467.469a49 49 0 0 1-.003 2.618c-.015.438.175.515.555.505.83-.022 1.661-.014 2.493-.005.705.008.987.283 1.002.973q.016.78 0 1.559c-.014.7-.287.983-.982.993-.852.013-1.703.018-2.555-.003-.368-.009-.522.096-.51.488a49 49 0 0 1 0 2.618c-.012.404.162.487.52.479a71 71 0 0 1 2.493-.004c.739.008 1.022.288 1.035 1.008.01.54.007 1.08 0 1.62-.008.577-.313.895-.888.899-1.537.01-3.075.013-4.612-.003-.573-.005-.871-.337-.878-.912-.007-.685-.027-1.372.007-2.057.02-.425-.097-.588-.549-.57-.808.035-1.62.017-2.43.007-.773-.008-1.058-.282-1.08-1.045a25 25 0 0 1 0-1.495c.024-.73.307-1.015 1.037-1.027A69 69 0 0 1 22 18.62c.348.008.473-.1.465-.46a55 55 0 0 1 0-2.619c.008-.348-.098-.475-.457-.466-.83.022-1.661.013-2.493.005-.798-.008-1.088-.293-1.108-1.09a22 22 0 0 1 .003-1.495c.027-.687.317-.973 1.013-.987a72 72 0 0 1 2.555 0c.322.005.497-.05.487-.436a48 48 0 0 1 0-2.68c.01-.387-.167-.444-.488-.439q-1.215.018-2.43.002c-.852-.01-1.125-.279-1.142-1.117-.01-.498.023-.998-.01-1.495-.032-.473.102-.665.615-.64.87.042 1.745.012 2.617.012v-.022zm4.03 26.417c-.375 2.088.614 3.895 1.22 5.773.284.878.382 1.738.065 2.618-.633 1.757-2.543 2.71-4.341 2.17-1.767-.53-2.857-2.361-2.389-4.151.294-1.12.705-2.21 1.095-3.304.214-.595.314-1.19.299-1.823-.027-1.059-.012-2.117-.005-3.177.005-.828.293-1.11 1.135-1.12a87 87 0 0 1 1.743 0c.907.009 1.168.275 1.177 1.207.005.602 0 1.203 0 1.806z"/><path fill="#FEB01F" d="M23.642 36.424q1.344 0 1.71 1.323c.215.782-.034 1.553-.642 1.995-.6.435-1.54.44-2.168.01-.615-.42-.874-1.195-.664-1.988q.357-1.34 1.762-1.34z"/></g><defs><clipPath id="clip0_20762_37355"><path fill="#fff" d="M0 0h64v64H0z"/></clipPath></defs></svg>`;
    }

   static iconAttachmentTxt() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none" viewBox="0 0 64 64"><g clip-path="url(#clip0_20762_37349)"><path fill="#251D36" d="M48.525 64h-33.3a6.83 6.83 0 0 1-4.262-1.665c-1.906-1.623-3.09-3.657-3.093-6.209-.018-16.048-.012-32.096-.007-48.143 0-3.373 2.65-6.823 5.902-7.691.683-.182 1.397-.215 2.1-.215Q26.496.066 37.127.075c.201 0 .416-.063.603.077.237.375.202.795.202 1.208v15.945c0 .228.006.457.003.685-.005.422.21.6.617.593.228-.003.456.004.685.004l15.07-.002c.438 0 .87.02 1.298.115.315.14.373.422.395.72.018.248.01.498.01.748 0 11.907-.027 23.813.018 35.719.012 3.098-2.091 6.474-5.255 7.724-.728.289-1.505.242-2.251.39z"/><path fill="#676173" d="M37.667.152c.413.217.668.604.978.927 5.575 5.807 11.143 11.62 16.712 17.433.1.104.185.22.278.33-5.753 0-11.507-.005-17.26.015-.545.002-.703-.14-.702-.695.02-5.713.014-11.426.012-17.138 0-.29-.012-.582-.018-.872"/><path fill="#FEFEFE" d="M31.948 43.207c-.658 1.102-1.278 2.104-1.858 3.127-.19.333-.403.457-.785.443-.827-.028-1.657-.008-2.48-.008-.07-.245.097-.378.187-.53 1.003-1.697 2-3.397 3.033-5.073.262-.424.285-.734.015-1.169-.972-1.563-1.897-3.155-2.895-4.826 1.033 0 1.977.005 2.92-.004.278-.001.322.23.422.395.471.772.931 1.55 1.44 2.4.501-.848.965-1.601 1.396-2.375.17-.303.36-.441.725-.428.849.03 1.7.01 2.649.01-.207.357-.377.655-.552.95-.793 1.338-1.572 2.687-2.393 4.007-.224.358-.197.601.013.945 1.005 1.646 1.98 3.311 2.965 4.97.125.21.238.425.41.728-1.012 0-1.935-.01-2.858.005-.312.005-.367-.237-.477-.418-.612-1.012-1.212-2.029-1.877-3.149M21.577 35.17c1.431 0 2.865.013 4.296-.007.389-.005.567.071.534.506a9 9 0 0 0 0 1.494c.038.465-.155.55-.569.531-.725-.03-1.455.02-2.178-.018-.457-.025-.592.092-.587.57.027 2.573.014 5.148.014 7.723q0 .804-.834.804c-.498 0-1-.034-1.493.01-.505.043-.667-.104-.662-.635.029-2.615.004-5.232.024-7.847.003-.46-.075-.66-.595-.625-.765.05-1.535-.003-2.304.02-.33.01-.431-.095-.416-.42.025-.518.035-1.04-.002-1.557-.03-.426.088-.566.537-.556 1.41.03 2.823.011 4.235.011zm20.736 0c1.432 0 2.865.01 4.297-.006.338-.003.478.075.46.442a16 16 0 0 0 0 1.681c.017.346-.122.412-.43.406-.768-.019-1.537.023-2.303-.017-.464-.025-.589.102-.584.575.025 2.637 0 5.273.024 7.91.003.478-.102.663-.61.623a14 14 0 0 0-1.867-.002c-.407.022-.522-.103-.518-.513.018-2.657 0-5.315.02-7.971.003-.465-.084-.656-.599-.622-.765.05-1.535 0-2.303.02-.323.008-.44-.087-.427-.418.024-.539.029-1.08 0-1.619-.021-.38.094-.5.484-.493 1.453.023 2.905.008 4.358.008z"/></g><defs><clipPath id="clip0_20762_37349"><path fill="#fff" d="M0 0h64v64H0z"/></clipPath></defs></svg>`;
    }
    static iconAttachmentDoc() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none" viewBox="0 0 64 64"><g clip-path="url(#clip0_20762_37361)"><path fill="#0263D0" d="M48.65 64H15.102c-.055-.027-.109-.054-.174-.06-3.323-.377-5.931-2.617-6.826-5.854a7.8 7.8 0 0 1-.282-2.09c.005-15.962.025-31.922-.013-47.883C7.8 5.14 9.952 1.596 13.345.39c.79-.28 1.633-.308 2.46-.31C22.932.066 30.058.071 37.187.074c.181 0 .376-.055.543.072.265.453.24.957.24 1.452.003 5.043 0 10.088 0 15.131q-.002.374 0 .747c.013.93.148 1.06 1.102 1.072.311.003.623 0 .933 0H53.39c.747 0 1.493-.01 2.232.128.31.1.383.348.403.633.023.332.022.664.022.997 0 11.858.013 23.717-.007 35.575-.007 3.478-1.765 5.912-4.743 7.548-.825.454-1.764.4-2.652.572z"/><path fill="#4E91DE" d="M37.667.152c.211.025.298.212.421.34q8.7 9.076 17.394 18.157c.056.058.1.131.148.196H38.507c-.82 0-.824-.001-.824-.821V1.022c0-.29-.011-.582-.016-.872z"/><path fill="#FEFEFE" d="M15.763 40.42c0-1.559.015-3.117-.01-4.675-.006-.442.077-.637.575-.61 1.532.083 3.079-.15 4.599.156 2.801.567 4.33 2.65 4.123 5.565-.197 2.775-2.07 4.654-4.862 4.802-1.326.07-2.658.018-3.988.045-.377.008-.447-.15-.443-.482.011-1.6.005-3.2.005-4.8zm15.71-5.397c3.157.004 5.452 2.27 5.454 5.387.001 3.123-2.284 5.393-5.439 5.4-3.195.007-5.525-2.263-5.528-5.385-.003-3.127 2.322-5.405 5.513-5.402m12.014.005c1.108-.002 2.288.308 3.288 1.158a3.75 3.75 0 0 1 1.253 2.098c.064.287.029.465-.321.522-.614.098-1.222.238-1.83.365-.264.055-.43.048-.562-.279-.447-1.116-1.217-1.623-2.273-1.58-1.047.044-1.92.696-2.282 1.736-.333.956-.332 1.928.045 2.864.41 1.02 1.205 1.58 2.305 1.61 1.008.027 1.773-.413 2.132-1.391.103-.284.235-.275.46-.224.646.15 1.293.297 1.943.43.332.069.428.18.298.544-.483 1.358-1.436 2.212-2.775 2.648-1.193.39-2.416.402-3.623.073-2.368-.644-3.758-2.634-3.71-5.258.058-3.236 2.237-5.355 5.648-5.318z"/><path fill="#0263D0" d="M18.42 40.41c0-.852.012-1.705-.005-2.557-.007-.315.078-.468.417-.426.163.02.331.001.498.005 2.515.06 3.852 2.35 2.667 4.585-.567 1.07-1.585 1.343-2.684 1.383-1.106.038-.87.095-.89-.87-.015-.707-.003-1.413-.003-2.12m10.243.025c-.006-2.172 1.68-3.577 3.612-3.007 1.347.397 2.108 1.782 1.927 3.498-.155 1.45-1.195 2.505-2.562 2.599-1.688.115-2.97-1.217-2.977-3.09"/></g><defs><clipPath id="clip0_20762_37361"><path fill="#fff" d="M0 0h64v64H0z"/></clipPath></defs></svg>`;
    }
    static iconAttachmentCode() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none" viewBox="0 0 64 64"><g clip-path="url(#clip0_20762_37369)"><path fill="#7442EC" d="M48.65 64H15.102c-1.049-.18-2.11-.256-3.06-.86-2.622-1.665-4.21-3.963-4.217-7.12-.028-15.965.007-31.928-.032-47.893-.006-2.863 2.019-6.473 5.529-7.732.813-.291 1.685-.316 2.536-.318C22.967.064 30.073.069 37.182.072c.181 0 .376-.053.545.07.271.473.251.995.251 1.512.004 4.876 0 9.755 0 14.631v.56c0 1.645.045 1.69 1.662 1.69h13.322c.891 0 1.785-.036 2.668.129.293.075.372.3.4.565.037.351.03.706.03 1.058 0 11.868.015 23.738-.008 35.607-.007 3.451-1.759 5.88-4.71 7.516-.835.464-1.79.414-2.694.585z"/><path fill="#9E7BF1" d="M37.667.152c.205.035.3.212.425.344q8.696 9.076 17.388 18.156c.057.06.102.13.152.195l-17.082-.001c-.865 0-.867-.004-.867-.86z"/><path fill="#FEFEFE" d="M30.57 41.262c0-.478-.003-.955 0-1.433.007-1.077.43-1.539 1.51-1.654 1.303-.138 2.182-1.331 1.885-2.56-.243-1.003-1.06-1.633-2.085-1.61-1.015.024-1.768.647-1.983 1.647-.035.162-.047.328-.067.492-.092.798-.66 1.313-1.408 1.278-.774-.037-1.25-.57-1.26-1.41-.029-2.573 2.15-4.713 4.79-4.703 2.695.008 4.833 2.168 4.756 4.861-.06 2.067-1.078 3.532-2.973 4.354-.343.148-.473.311-.455.676.027.539.017 1.08.003 1.619-.023.941-.561 1.516-1.381 1.5-.772-.017-1.312-.622-1.327-1.502-.01-.518-.002-1.038-.002-1.557zm17.217-1.671c.03.36-.157.675-.43.95-1.689 1.692-3.374 3.385-5.072 5.069-.587.581-1.41.588-1.948.05-.54-.539-.554-1.352.033-1.954a203 203 0 0 1 3.792-3.79c.316-.308.301-.478-.009-.778a225 225 0 0 1-3.791-3.79c-.504-.515-.557-1.155-.21-1.712.305-.492.875-.712 1.461-.578.275.063.492.215.685.408l5.024 5.029c.29.29.471.628.463 1.098zm-25.18 6.461c-.399.009-.725-.145-1.004-.423-1.701-1.703-3.411-3.402-5.105-5.112-.606-.613-.598-1.361.02-1.985a729 729 0 0 1 5.065-5.065c.6-.595 1.384-.601 1.939-.053.558.552.558 1.328-.035 1.938-.81.834-1.644 1.645-2.462 2.472-.553.558-1.093 1.128-1.64 1.693.45.655 1.077 1.14 1.622 1.705.836.867 1.705 1.702 2.543 2.565.418.43.503.957.243 1.495-.233.48-.635.755-1.186.772z"/><path fill="#FDFDFE" d="M31.95 45.07a1.367 1.367 0 0 1 1.325 1.377 1.327 1.327 0 0 1-1.362 1.323c-.74-.012-1.348-.63-1.336-1.362.011-.711.666-1.351 1.373-1.34z"/></g><defs><clipPath id="clip0_20762_37369"><path fill="#fff" d="M0 0h64v64H0z"/></clipPath></defs></svg>`;
    }
    static iconAttachmentXml() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none" viewBox="0 0 64 64"><g clip-path="url(#clip0_20762_37376)"><path fill="#00723B" d="M48.027 64H15.102c-1.064-.16-2.117-.3-3.067-.903-2.605-1.653-4.163-3.95-4.17-7.073q-.046-23.975 0-47.95c.005-3.103 1.562-5.382 4.14-7.022 1.167-.741 2.457-.976 3.802-.978C22.935.066 30.062.07 37.19.074c.182 0 .375-.055.542.075.243.395.213.837.213 1.27q.002 7.854 0 15.707-.002.279 0 .561c.015.797.095.885.913.885 5.069.007 10.137.004 15.205 0 .52 0 1.039.012 1.549.119.288.121.376.366.395.651.015.229.015.457.015.685 0 11.995-.012 23.99.008 35.985.005 3.137-2.152 6.357-5.18 7.579-.667.27-1.373.296-2.075.346-.25.03-.51-.065-.752.064z"/><path fill="#59A480" d="M48.675 63.899q-.001.053-.025.102h-.623c.198-.146.418-.156.648-.102"/><path fill="#4D9C76" d="M37.667.152c.405.193.641.572.936.878q8.377 8.74 16.744 17.49c.1.103.186.22.28.33-5.73 0-11.46-.01-17.192.01-.603.001-.765-.169-.763-.767.021-5.69.013-11.38.011-17.07 0-.29-.011-.582-.016-.872z"/><path fill="#FEFEFE" d="M41.717 34.917c1.43.003 2.566.318 3.546 1.113.427.347.735.783.987 1.268.212.405.185.657-.312.82-.588.194-1.161.447-1.72.717-.33.16-.438.087-.583-.24-.41-.927-1.097-1.3-2.035-1.182-.44.055-.84.209-.897.707-.055.482.307.693.704.82.945.305 1.926.463 2.861.832 2.085.82 2.432 3.006 2.017 4.43-.212.728-.668 1.278-1.288 1.703-1.929 1.323-4.687 1.137-6.407-.435a3.76 3.76 0 0 1-1.135-1.963c-.075-.315-.018-.499.335-.585.563-.139 1.118-.31 1.67-.494.328-.108.478-.091.6.307.37 1.218 1.588 1.832 2.697 1.425.401-.148.686-.402.715-.85.028-.428-.227-.698-.58-.88-.947-.487-2.019-.617-2.99-1.043-1.609-.705-2.374-2.005-2.119-3.669a2.64 2.64 0 0 1 .747-1.473 4.28 4.28 0 0 1 3.187-1.328M18 35.056c.937 0 1.865.01 2.792-.005.276-.005.338.192.441.363.472.779.94 1.559 1.464 2.425.485-.818.953-1.57 1.378-2.343.183-.332.392-.465.778-.45.83.032 1.662.01 2.49.01.094.208-.071.318-.146.447-.865 1.465-1.715 2.94-2.619 4.381-.275.439-.241.75.015 1.17 1.007 1.645 1.98 3.314 2.962 4.974.102.171.187.353.325.616-.99 0-1.895-.01-2.798.005-.302.005-.379-.206-.494-.396-.615-1.029-1.226-2.059-1.893-3.179-.647 1.084-1.263 2.079-1.838 3.099-.197.348-.407.503-.824.483-.823-.04-1.648-.012-2.49-.012.024-.335.224-.535.355-.758.979-1.663 1.955-3.328 2.962-4.975.213-.348.227-.588.003-.945-.891-1.425-1.745-2.873-2.605-4.318-.101-.17-.266-.317-.26-.594zm11.018 5.755c0-1.723.015-3.448-.01-5.171-.006-.442.069-.639.567-.595.557.05 1.123.045 1.68 0 .54-.044.732.09.723.688-.038 2.597 0 5.193-.03 7.79-.005.512.157.622.632.612 1.308-.03 2.617.006 3.925-.02.425-.009.54.135.517.535-.03.518-.019 1.038-.004 1.556.01.302-.056.449-.406.445a488 488 0 0 0-7.165.004c-.457.003-.434-.24-.432-.547.005-1.765.002-3.532.002-5.297z"/></g><defs><clipPath id="clip0_20762_37376"><path fill="#fff" d="M0 0h64v64H0z"/></clipPath></defs></svg>`;
    }
    static iconAttachmentPdf() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="none" viewBox="0 0 64 64"><g clip-path="url(#clip0_20762_37383)"><path fill="#E4252A" d="M48.65 64H15.102c-.055-.026-.109-.053-.174-.06-3.321-.376-5.933-2.623-6.828-5.856a8.2 8.2 0 0 1-.278-2.215c.006-15.877 0-31.755.008-47.632 0-3.11 1.48-5.403 4.008-7.112C13.03.32 14.362.08 15.745.08 22.933.064 30.123.072 37.312.074c.141 0 .293-.035.418.073.265.453.237.957.237 1.453.003 5.067 0 10.132 0 15.199 0 .248-.004.498.001.746.017.859.154.995 1.035 1.005.727.009 1.454.004 2.18.004h12.33c.707 0 1.412-.005 2.109.126.275.092.373.305.396.574.024.27.027.54.027.808 0 12.023.005 24.047-.002 36.07-.001 3.117-2.251 6.355-5.146 7.468-.727.28-1.505.24-2.25.404z"/><path fill="#EC676A" d="M37.667.152c.381.19.611.545.893.839q8.402 8.755 16.797 17.521c.1.104.186.22.278.33-5.728 0-11.458-.006-17.187.015-.596.002-.776-.165-.775-.768.02-5.668.014-11.335.012-17.003 0-.312-.012-.622-.018-.934"/><path fill="#FEFEFE" d="M30.245 36.111c1.08.003 2.163-.042 3.223.217 2.815.683 4.409 2.843 4.304 5.816-.117 3.294-2.207 5.44-5.547 5.614-1.43.075-2.867.013-4.298.03-.292.003-.397-.08-.395-.384q.012-5.453 0-10.908c0-.307.121-.393.408-.388.768.011 1.537.003 2.305.003m-12.938 5.874c0-1.785.013-3.571-.01-5.356-.005-.417.13-.53.531-.525 1.412.02 2.824 0 4.235.013.435.005.877.027 1.3.112 1.914.386 3.074 1.938 2.934 3.883-.14 1.947-1.494 3.305-3.447 3.432-.642.041-1.288.066-1.928.025-.542-.035-.662.171-.645.671.035 1.017-.004 2.035.018 3.052.008.37-.082.518-.482.498a20 20 0 0 0-1.991 0c-.402.019-.529-.098-.524-.513.024-1.765.01-3.53.01-5.293zm21.971-.03c0-1.767.014-3.532-.01-5.298-.006-.44.127-.559.559-.555q3.583.029 7.166 0c.415-.004.615.086.569.543-.067.653.275 1.508-.139 1.913-.38.374-1.225.094-1.863.104q-1.434.021-2.867-.002c-.308-.005-.426.065-.438.408-.052 1.464-.065 1.464 1.383 1.464.79 0 1.58.025 2.369-.01.428-.019.533.143.51.535-.029.476-.035.956 0 1.433.031.427-.089.578-.542.563-1.078-.033-2.16.009-3.24-.02-.397-.01-.485.12-.48.494.022 1.246-.007 2.493.017 3.74.006.398-.094.55-.515.526a17 17 0 0 0-1.93 0c-.429.024-.565-.088-.559-.54.029-1.765.012-3.531.012-5.298z"/><path fill="#E4252A" d="M31.357 38.668c2.791.02 4.273 2.347 3.116 4.905-.513 1.137-1.516 1.512-2.658 1.648q-1.371.164-1.372-1.168v-4.477q0-.914.912-.908zm-11.07 1.137q0-1.136 1.13-1.136c.27 0 .541-.012.808.015.663.065 1.082.505 1.1 1.131.018.634-.363 1.13-1.023 1.2-.575.062-1.162.022-1.742.035-.227.005-.28-.113-.277-.308.005-.312 0-.623 0-.935z"/></g><defs><clipPath id="clip0_20762_37383"><path fill="#fff" d="M0 0h64v64H0z"/></clipPath></defs></svg>`;
    }

    static iconFinishedTitle() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="8" fill="none" viewBox="0 0 14 8"><path stroke="#40484F" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 1 7 7 1 1"/></svg>`;
    }

    static iconDragAndDrop() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="20" fill="#d2dae0" viewBox="0 0 12 20"><circle cx="2" cy="2" r="2"/><circle cx="10" cy="2" r="2"/><circle cx="2" cy="10" r="2"/><circle cx="10" cy="10" r="2"/><circle cx="2" cy="18" r="2"/><circle cx="10" cy="18" r="2"/></svg>`;
    }

    static iconTwoSidesArrows() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path id="Arrow / Arrow_Left_Right" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m16 13 3 3m0 0-3 3m3-3H5m3-5L5 8m0 0 3-3M5 8h14"/></svg>`;
    }

    static iconListMinimalistic() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 22 22"><path stroke="#40484F" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.334 5.5h11.917M7.334 11h11.917M7.334 16.5h11.917M2.75 5.5h.008M2.75 11h.008m-.008 5.5h.008"/></svg>`;}

    static iconListMinimalisticDark() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.334 5.5h11.917M7.334 11h11.917M7.334 16.5h11.917M2.75 5.5h.008M2.75 11h.008m-.008 5.5h.008"/></svg>`;}

    static iconList() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 18 18"><path fill="#BBC7D1" d="M.985 10.6c-.046-.057-.029-.124-.029-.186a906 906 0 0 1 0-2.765c0-.341.176-.517.518-.517h2.765c.062 0 .129-.018.185.028.02.057.02.115.02.173v2.66c0 .182-.034.35-.172.48a.53.53 0 0 1-.366.143c-.94.008-1.879.002-2.818.003-.036 0-.069-.01-.103-.02M.978 4.568c-.04-.064-.023-.136-.023-.204V1.67c0-.38.162-.545.539-.545l2.763.001c.067 0 .142-.024.2.034-.033.881-.008 1.764-.014 2.645-.004.644-.168.812-.809.812h-2.33c-.11 0-.223.007-.326-.048zm.006 12.028c-.046-.062-.027-.135-.027-.203Q.954 15.037.956 13.68c0-.374.169-.546.546-.547q1.34-.002 2.68 0c.068 0 .137.016.206.025.06.067.055.151.056.232 0 .87.003 1.738-.001 2.607-.003.427-.197.616-.626.617-.886.003-1.773 0-2.66.002a.6.6 0 0 1-.173-.02m10.74-15.263q2.392.002 4.786-.001c.198 0 .357.053.448.24a.42.42 0 0 1-.33.601c-.04.005-.082.002-.123.002H6.951c-.298 0-.469-.127-.495-.362-.03-.283.149-.478.447-.478h4.821zm.001 3.37H7.044c-.088 0-.174-.006-.26-.028-.236-.058-.357-.234-.326-.482.023-.188.194-.33.408-.331q1.21-.002 2.42-.001l7.24-.002c.175 0 .323.036.419.198a.412.412 0 0 1-.244.614 1 1 0 0 1-.277.032zm-.025 9.471H6.896c-.293 0-.452-.162-.44-.441a.395.395 0 0 1 .298-.367 1 1 0 0 1 .277-.034q4.707.002 9.415.002c.312 0 .47.092.54.316a.402.402 0 0 1-.36.524q-.088.003-.175.001zm.01 2.525H6.906c-.17 0-.309-.053-.395-.209a.43.43 0 0 1 .012-.448c.073-.125.195-.16.323-.183.04-.008.081-.003.122-.003l9.536-.001c.197 0 .36.053.452.236a.417.417 0 0 1-.338.605c-.052.005-.105.002-.157.002H11.71m.02-8.521H6.91c-.27 0-.44-.147-.454-.384a.42.42 0 0 1 .388-.455c.046-.005.093-.002.14-.002h9.483c.302 0 .449.09.519.316a.417.417 0 0 1-.348.523c-.064.006-.128.002-.193.002zm0 1.676q2.4.001 4.802-.002c.158 0 .286.04.383.166.209.269.046.627-.308.675-.046.006-.093.003-.14.003h-9.5c-.306 0-.497-.145-.51-.386-.017-.263.152-.45.417-.455.292-.004.584-.001.877-.001z"/><path fill="#707A83" d="M.979 4.568c.155-.002.31-.007.465-.007H3.74c.482 0 .647-.163.647-.637q-.001-1.298.001-2.594c0-.062-.04-.149.07-.17.197.081.278.237.278.442q.002 1.41 0 2.82c-.001.287-.179.48-.467.482q-1.428.008-2.856 0c-.23-.002-.365-.12-.434-.336m.005 6.029c.058-.061.132-.034.199-.035l2.658-.001c.369 0 .546-.177.546-.546l.001-2.659c0-.066-.027-.141.035-.198.212.057.309.212.31.414q.009 1.445 0 2.89a.433.433 0 0 1-.444.446q-1.445.008-2.891 0c-.202-.002-.356-.1-.414-.31m-.001 5.998c.057-.064.132-.037.198-.037l2.699-.002c.327 0 .506-.177.506-.509q.002-1.445.001-2.892c.215.051.346.197.347.418q.007 1.448 0 2.894a.43.43 0 0 1-.447.44q-1.448.002-2.894 0c-.209 0-.337-.104-.41-.312"/></svg>`;}

    static iconGuestAvatar() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="none" viewBox="0 0 30 30"><circle cx="14.583" cy="14.583" r="14" fill="#EBF0F4" stroke="#707A83" stroke-dasharray="3.5 3.5" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.167"/><path fill="#707A83" d="M22.698 14.674c-.62-.069-1.179-.13-1.739-.194-.8-.089-1.6-.157-2.403-.214a56.6 56.6 0 0 0-8.462.034q-1.784.138-3.558.365c-.357.046-.659-.174-.698-.503-.042-.34.202-.614.575-.655.397-.043.793-.1 1.19-.14.1-.01.11-.068.13-.142q.394-1.518.792-3.034.18-.694.363-1.386a2.315 2.315 0 0 1 2.921-1.63c.863.255 1.723.524 2.582.793a.55.55 0 0 0 .349-.001q1.254-.393 2.51-.778c1.336-.41 2.637.302 2.998 1.654.39 1.454.766 2.91 1.142 4.368.03.116.077.15.19.163.386.038.77.088 1.155.14a.587.587 0 0 1 .518.617c-.023.317-.291.552-.555.543m-12.695.968a3.11 3.11 0 0 1 2.98 2.211c.045.154.094.194.251.167a8.2 8.2 0 0 1 2.75-.008c.12.02.123-.045.147-.122.348-1.09 1.064-1.816 2.166-2.13 1.699-.484 3.467.58 3.861 2.307a3.113 3.113 0 1 1-6.095 1.268c-.019-.097-.042-.142-.148-.16a7.7 7.7 0 0 0-2.712.024c-.09.017-.12.06-.14.151-.308 1.437-1.418 2.403-2.882 2.517-1.58.123-3.094-1.137-3.258-2.714-.183-1.744.915-3.188 2.646-3.476.143-.024.29-.025.434-.036"/></svg>`;}

    static iconGuestAvatarDark() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="none" viewBox="0 0 30 30"><circle cx="14.583" cy="14.583" r="14" fill="#d6dde3" stroke="#707A83" stroke-dasharray="3.5 3.5" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.167"/><path fill="#707A83" d="M22.698 14.674c-.62-.069-1.179-.13-1.739-.194-.8-.089-1.6-.157-2.403-.214a56.6 56.6 0 0 0-8.462.034q-1.784.138-3.558.365c-.357.046-.659-.174-.698-.503-.042-.34.202-.614.575-.655.397-.043.793-.1 1.19-.14.1-.01.11-.068.13-.142q.394-1.518.792-3.034.18-.694.363-1.386a2.315 2.315 0 0 1 2.921-1.63c.863.255 1.723.524 2.582.793a.55.55 0 0 0 .349-.001q1.254-.393 2.51-.778c1.336-.41 2.637.302 2.998 1.654.39 1.454.766 2.91 1.142 4.368.03.116.077.15.19.163.386.038.77.088 1.155.14a.587.587 0 0 1 .518.617c-.023.317-.291.552-.555.543m-12.695.968a3.11 3.11 0 0 1 2.98 2.211c.045.154.094.194.251.167a8.2 8.2 0 0 1 2.75-.008c.12.02.123-.045.147-.122.348-1.09 1.064-1.816 2.166-2.13 1.699-.484 3.467.58 3.861 2.307a3.113 3.113 0 1 1-6.095 1.268c-.019-.097-.042-.142-.148-.16a7.7 7.7 0 0 0-2.712.024c-.09.017-.12.06-.14.151-.308 1.437-1.418 2.403-2.882 2.517-1.58.123-3.094-1.137-3.258-2.714-.183-1.744.915-3.188 2.646-3.476.143-.024.29-.025.434-.036"/></svg>`;}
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
        this.loadFonts();
        this.loadCSS();
    };

    loadFonts() {
        const preconnect_first = document.createElement('link');
        preconnect_first.rel = 'preconnect';
        preconnect_first.href = 'https://fonts.googleapis.com';
        document.head.appendChild(preconnect_first);

        const preconnect_second = document.createElement('link');
        preconnect_second.rel = 'preconnect';
        preconnect_second.href = 'https://fonts.gstatic.com';
        preconnect_second.crossOrigin = 'crossorigin';
        document.head.appendChild(preconnect_second);

        const fontLink = document.createElement('link');
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap';
        document.head.appendChild(fontLink);
    }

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
                placeholder: "Describe the issue.",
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
        // Only our own editor iframe may send messages: any other frame on the page could forge a comment
        if (!this.iframe || event.source !== this.iframe.contentWindow) return;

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
                    event.data.source === 'spotfix-message-editor-iframe' &&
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
