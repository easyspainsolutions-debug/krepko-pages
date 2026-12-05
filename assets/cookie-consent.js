(function () {
'use strict';
var STORAGE_KEY = 'krepko_consent_v1';
var GA_ID = 'G-8F3TB9QMLY';
var IS_PROD = window.location.hostname === 'krepko.es';
function getConsent() {
try { return window.localStorage.getItem(STORAGE_KEY); }
catch (_) { return null; }
}
function setConsent(value) {
try { window.localStorage.setItem(STORAGE_KEY, value); }
catch (_) { }
}
function loadGA() {
if (!IS_PROD || window.__krepkoGaLoaded) return;
window.__krepkoGaLoaded = true;
var s = document.createElement('script');
s.async = true;
s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
document.head.appendChild(s);
window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
window.gtag('js', new Date());
window.gtag('config', GA_ID, { anonymize_ip: true });
}
function loadClarity() {
var m = document.querySelector('meta[name="krepko-clarity"]');
var id = m && (m.getAttribute('content') || '').trim();
if (!IS_PROD || !id || window.__krepkoClarityLoaded) return;
window.__krepkoClarityLoaded = true;
window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
var s = document.createElement('script');
s.async = true;
s.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(id);
document.head.appendChild(s);
window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
}
function hideBanner(animate) {
var banner = document.getElementById('cookie-consent');
if (!banner || banner.hasAttribute('hidden')) return;
var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!animate || reduce || !banner.getBoundingClientRect().height) {
banner.setAttribute('hidden', '');
return;
}
if (banner.classList.contains('is-leaving')) return;
var t;
function done(e) {
if (e && e.target !== banner) return;
clearTimeout(t);
banner.removeEventListener('animationend', done);
banner.classList.remove('is-leaving');
banner.setAttribute('hidden', '');
}
banner.classList.add('is-leaving');
banner.addEventListener('animationend', done);
t = setTimeout(done, 260);
}
function showBanner() {
var banner = document.getElementById('cookie-consent');
if (!banner) return;
var ref = document.referrer || '';
var origin = window.location.origin;
if (origin && ref.indexOf(origin + '/') === 0) banner.classList.add('is-still');
banner.removeAttribute('hidden');
}
function onBannerClick(e) {
var btn = e.target.closest('[data-consent]');
if (!btn) return;
var value = btn.getAttribute('data-consent');
if (value !== 'all' && value !== 'essential') return;
setConsent(value);
if (value === 'all') { loadGA(); loadClarity(); }
hideBanner(true);
}
function init() {
var consent = getConsent();
if (consent === 'all') {
loadGA();
loadClarity();
hideBanner();
} else if (consent === 'essential') {
hideBanner();
} else {
showBanner();
}
var banner = document.getElementById('cookie-consent');
if (banner) banner.addEventListener('click', onBannerClick);
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', init);
} else {
init();
}
window.addEventListener('pageshow', function (e) {
if (!e.persisted) return;
var consent = getConsent();
if (consent !== 'all' && consent !== 'essential') return;
if (consent === 'all') { loadGA(); loadClarity(); }
hideBanner();
});
window.krepkoResetConsent = function () {
try { window.localStorage.removeItem(STORAGE_KEY); } catch (_) {}
window.location.reload();
};
})();
