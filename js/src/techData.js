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
