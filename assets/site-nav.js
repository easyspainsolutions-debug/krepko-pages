document.addEventListener('touchstart', function () {}, { passive: true });
(function () {
'use strict';
var root = document.documentElement;
var nav = document.querySelector('.site-nav');
if (!nav) return;
var flags = ' ' + (nav.getAttribute('data-bars') || '') + ' ';
var HIDE_PHONE = flags.indexOf(' hide-phone ') >= 0;
var SEARCH_DESK = flags.indexOf(' search-desk ') >= 0;
var path = location.pathname.replace(/^\/(uk|es|en)(?=\/|$)/, '') || '/';
var HOME = path === '/' || path === '/index.html';
var bbar = document.getElementById('sticky-cta');
var desk = window.matchMedia ? window.matchMedia('(min-width: 900px)') : { matches: true };
var dialogs = [].slice.call(document.querySelectorAll('dialog'));
if (bbar) bbar.removeAttribute('hidden');
var consent = document.getElementById('cookie-consent');
function bannerOpen() {
if (!consent || consent.hidden) return false;
return consent.getBoundingClientRect().height > 0;
}
var section = HOME ? 'home'
: /^\/blog(\/|$)/.test(path) ? 'blog'
: /^\/about(\/|$)/.test(path) ? 'about'
: /^\/(partners|es|en|aviso-legal|cookies|privacidad|terminos|review|hello)(\/|$)/.test(path) ? ''
: 'services';
if (section && section !== 'home') {
[].forEach.call(nav.querySelectorAll('.site-nav__link'), function (a) {
var href = (a.getAttribute('href') || '').replace(/^\/(uk|es|en)(?=\/)/, '');
if (href !== '/' + section + '/') return;
a.classList.add('is-current');
if (href === path) a.setAttribute('aria-current', 'page');
});
}
if (section) {
var item = document.querySelector('.site-menu__link[data-page="' + section + '"]');
if (item) item.classList.add('active');
}
var state = '';
var last = window.scrollY || 0;
var acc = 0;
var waIn = false;
var footIn = false;
function phone() { return !desk.matches; }
function hides() {
if (phone()) return HIDE_PHONE && !HOME && !!bbar;
return SEARCH_DESK;
}
function locked() { return root.hasAttribute('data-bar-lock'); }
function paint() {
if (waIn) root.setAttribute('data-wa-in', '');
else root.removeAttribute('data-wa-in');
if (!bbar || locked()) return;
var on;
if (!phone() || HOME) on = false;
else if (HIDE_PHONE) on = state === 'down';
else on = (window.scrollY || 0) > window.innerHeight * 0.8;
bbar.classList.toggle('is-on', on && !waIn && !footIn);
}
function set(s) {
if (s === state) return;
state = s;
root.setAttribute('data-bar', s);
paint();
schedule();
}
function pinned() { return phone() && (bannerOpen() || (footIn && !waIn)); }
function settle() {
if (!locked() && state === 'down' && pinned()) set('up');
}
function onScroll() {
var y = window.scrollY || 0;
var d = y - last;
last = y;
if (locked()) return;
if (!hides() || y < window.innerHeight) {
acc = 0;
set('top');
} else if (d) {
acc = (d > 0) === (acc > 0) ? acc + d : d;
if (acc > 6) set(pinned() ? 'up' : 'down');
else if (acc < -6) set('up');
}
settle();
paint();
}
set(hides() && (window.scrollY || 0) >= window.innerHeight ? 'down' : 'top');
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
var inner = nav.querySelector('.site-nav__inner');
nav.addEventListener('focusin', function (e) {
if (state === 'down' && inner && inner.contains(e.target)) set('up');
});
function syncLock() {
var open = dialogs.some(function (d) { return d.open; });
if (open) {
root.setAttribute('data-bar-lock', '');
} else if (locked()) {
root.removeAttribute('data-bar-lock');
last = window.scrollY || 0;
acc = 0;
paint();
}
}
if (dialogs.length && window.MutationObserver) {
var mo = new MutationObserver(syncLock);
dialogs.forEach(function (d) { mo.observe(d, { attributes: true, attributeFilter: ['open'] }); });
}
var CHROME = '.topbar, .site-nav, .sticky-cta, dialog, .cookie-consent';
function isButton(a) {
if (a.closest(CHROME) || a.offsetHeight < 32) return false;
var bg = window.getComputedStyle(a).backgroundColor || '';
return !!bg && bg !== 'transparent' && !/^rgba\(.*,\s*0\)$/.test(bg);
}
function floor(r) {
if (!consent || consent.hidden) return window.innerHeight;
var c = consent.getBoundingClientRect();
if (!c.height) return window.innerHeight;
var overlap = Math.min(c.right, r.right) - Math.max(c.left, r.left);
if (overlap <= r.width / 2) return window.innerHeight;
return Math.min(window.innerHeight, c.top);
}
var topbar = document.querySelector('.topbar');
var searchBar = nav.querySelector('.site-nav__bar');
function chromeBottom() {
if (state === 'down') return desk.matches && searchBar ? searchBar.offsetHeight : 0;
var tb = topbar ? topbar.getBoundingClientRect().bottom : 0;
return Math.max(0, tb) + nav.offsetHeight;
}
function inView(el, top) {
var r = el.getBoundingClientRect();
if (!r.height) return false;
return Math.min(r.bottom, floor(r)) - Math.max(r.top, top) >= r.height / 2;
}
var find = document.querySelector('.hm-find__field');
var findOut = false;
function checkFind(top) {
var out = false;
if (find) {
var r = find.getBoundingClientRect();
out = r.height > 0 && Math.min(r.bottom, window.innerHeight) - Math.max(r.top, top) < r.height / 2;
}
if (out === findOut) return;
findOut = out;
if (out) root.setAttribute('data-find-out', '');
else root.removeAttribute('data-find-out');
}
var btns = [];
var queued = false;
function check() {
queued = false;
var top = chromeBottom();
checkFind(top);
var on = btns.some(function (b) { return inView(b, top); });
if (on !== waIn) { waIn = on; settle(); paint(); }
}
function schedule() {
if (queued) return;
queued = true;
(window.requestAnimationFrame || setTimeout)(check);
}
function watchButtons() {
btns = [].filter.call(
document.querySelectorAll('a[href*="wa.me/"], a[href*="api.whatsapp.com"]'), isButton);
check();
}
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule, { passive: true });
window.addEventListener('load', schedule);
window.addEventListener('pageshow', schedule);
function ready() {
var raf = window.requestAnimationFrame || setTimeout;
raf(function () { raf(function () { root.setAttribute('data-ready', ''); }); });
}
if (document.readyState === 'complete') ready();
else window.addEventListener('load', ready);
if (bbar && 'IntersectionObserver' in window) {
var stops = document.querySelectorAll('.site-footer');
var hits = [];
var sio = new IntersectionObserver(function (entries) {
entries.forEach(function (e) {
var i = hits.indexOf(e.target);
if (e.isIntersecting && i < 0) hits.push(e.target);
if (!e.isIntersecting && i >= 0) hits.splice(i, 1);
});
footIn = hits.length > 0;
settle();
paint();
}, { rootMargin: '0px 0px -10% 0px' });
[].forEach.call(stops, function (s) { sio.observe(s); });
}
function onMedia() { watchButtons(); onScroll(); }
if (desk.addEventListener) desk.addEventListener('change', onMedia);
else if (desk.addListener) desk.addListener(onMedia);
watchButtons();
if (consent && window.MutationObserver) {
new MutationObserver(function () { settle(); paint(); schedule(); setTimeout(schedule, 350); })
.observe(consent, { attributes: true, attributeFilter: ['hidden'] });
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(watchButtons);
document.addEventListener('krepko:wa-buttons', watchButtons);
window.addEventListener('hashchange', watchButtons);
})();
(function () {
var se = document.documentElement;
function scrollNow(dy) {
var sb = se.style.scrollBehavior;
se.style.scrollBehavior = 'auto';
window.scrollBy(0, dy);
se.style.scrollBehavior = sb;
}
function groupOf(d) { return d.closest('.faq__list') || d.parentElement; }
document.addEventListener('toggle', function (e) {
var d = e.target;
if (!d || d.tagName !== 'DETAILS' || !d.open) return;
if (d.closest('.home-faq') || d.classList.contains('lang-sw')) return;
var group = groupOf(d);
if (!group) return;
var top = d.getBoundingClientRect().top;
var siblings = group.querySelectorAll(':scope > details[open]');
for (var i = 0; i < siblings.length; i++) {
var o = siblings[i];
if (o === d || o._closing) continue;
stop(o);
o.open = false;
}
var shift = d.getBoundingClientRect().top - top;
if (shift < -1) scrollNow(shift);
}, true);
var DUR = 240;
var EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';
var path = location.pathname.replace(/^\/(uk|es|en)(?=\/|$)/, '') || '/';
var HOME = path === '/' || path === '/index.html';
var rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
if (HOME || typeof Element === 'undefined' || !Element.prototype.animate) return;
function panel(d) { return d.querySelector(':scope > .faq__a'); }
function clip(p, on) { p.style.overflow = on ? 'hidden' : ''; }
function frameOf(p) {
if (!p._anim) return null;
var cs = getComputedStyle(p);
return { height: cs.height, paddingBottom: cs.paddingBottom, opacity: cs.opacity };
}
function stop(d) {
var p = panel(d);
d._closing = false;
d.classList.remove('is-closing');
if (p && p._anim) { p._anim.cancel(); p._anim = null; clip(p, false); }
}
function run(d, p, frames, end) {
var a = p.animate(frames, { duration: DUR, easing: EASE });
p._anim = a;
a.onfinish = function () {
if (p._anim !== a) return;
p._anim = null;
clip(p, false);
if (end) end();
};
setTimeout(function () { if (p._anim === a) a.finish(); }, DUR + 120);
}
function expand(d, p) {
var from = frameOf(p);
if (p._anim) { p._anim.cancel(); p._anim = null; }
d._closing = false;
d.classList.remove('is-closing');
d.open = true;
var cs = getComputedStyle(p);
var to = { height: p.getBoundingClientRect().height + 'px', paddingBottom: cs.paddingBottom, opacity: 1 };
clip(p, true);
run(d, p, [from || { height: '0px', paddingBottom: '0px', opacity: 0 }, to], null);
}
function collapse(d, p) {
var from = frameOf(p);
if (p._anim) { p._anim.cancel(); p._anim = null; }
if (!from) {
var cs = getComputedStyle(p);
from = { height: p.getBoundingClientRect().height + 'px', paddingBottom: cs.paddingBottom, opacity: 1 };
}
d._closing = true;
d.classList.add('is-closing');
clip(p, true);
run(d, p, [from, { height: '0px', paddingBottom: '0px', opacity: 0 }], function () {
d._closing = false;
d.open = false;
d.classList.remove('is-closing');
});
}
window.addEventListener('click', function (e) {
if (e.defaultPrevented || (rm && rm.matches)) return;
var s = e.target && e.target.closest ? e.target.closest('summary') : null;
var d = s && s.parentElement;
if (!d || d.tagName !== 'DETAILS' || !d.classList.contains('faq__item')) return;
if (d.closest('.home-faq') || d.querySelector(':scope > summary') !== s) return;
var p = panel(d);
if (!p) return;
e.preventDefault();
if (d.open && !d._closing) { collapse(d, p); return; }
var group = groupOf(d);
var top = d.getBoundingClientRect().top;
var open = group ? group.querySelectorAll(':scope > details[open]') : [];
for (var i = 0; i < open.length; i++) {
var o = open[i];
if (o === d || o._closing) continue;
var op = panel(o);
if (!op || (o.compareDocumentPosition(d) & Node.DOCUMENT_POSITION_FOLLOWING)) {
stop(o);
o.open = false;
} else collapse(o, op);
}
var shift = d.getBoundingClientRect().top - top;
if (shift < -1) scrollNow(shift);
expand(d, p);
});
})();
(function(){
var d = document.getElementById('site-menu-dialog');
var trigger = document.querySelector('.site-nav__menu-btn');
if (!d) return;
var themeMeta = document.querySelector('meta[name="theme-color"]');
var themeIdle = themeMeta ? themeMeta.getAttribute('content') : null;
if (themeMeta && themeIdle && window.MutationObserver) {
new MutationObserver(function(){
var sheet = (getComputedStyle(document.documentElement).getPropertyValue('--k-bg') || '').trim();
themeMeta.setAttribute('content', d.hasAttribute('open') ? (sheet || themeIdle) : themeIdle);
}).observe(d, {attributes: true, attributeFilter: ['open']});
}
var nativeClose = window.HTMLDialogElement && HTMLDialogElement.prototype.close;
var rmMenu = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
var leaveSheet = null, leaveTimer = 0, leaveArg;
function endLeave(){
clearTimeout(leaveTimer);
leaveTimer = 0;
if (leaveSheet) leaveSheet.removeEventListener('animationend', onLeaveEnd);
leaveSheet = null;
d.classList.remove('is-closing');
}
function finishLeave(){
if (!leaveSheet) return;
var v = leaveArg;
endLeave();
if (d.open) nativeClose.call(d, v);
}
function onLeaveEnd(e){ if (e.target === leaveSheet) finishLeave(); }
if (nativeClose) d.close = function(v){
if (!d.open || leaveSheet) return;
var ev = window.event;
var toSearch = ev && ev.target && ev.target.closest && ev.target.closest('[data-open-search]');
var sheet = d.querySelector('.site-menu__sheet');
if ((rmMenu && rmMenu.matches) || toSearch || !sheet) { nativeClose.call(d, v); return; }
leaveSheet = sheet;
leaveArg = v;
d.classList.add('is-closing');
sheet.addEventListener('animationend', onLeaveEnd);
leaveTimer = setTimeout(finishLeave, 260);
};
d.addEventListener('close', endLeave);
d.addEventListener('click', function(e){ if (e.target === d) d.close(); });
function closeNow(){
if (leaveSheet) finishLeave();
else if (!d.open) return;
else if (nativeClose) nativeClose.call(d);
else d.close();
}
d.addEventListener('keydown', function(e){
if (e.key === 'Escape') { e.preventDefault(); closeNow(); }
});
var viaKey = false;
document.addEventListener('keydown', function(){ viaKey = true; }, true);
document.addEventListener('pointerdown', function(){ viaKey = false; }, true);
d.addEventListener('close', function(){
if (!trigger) return;
if (!viaKey) {
trigger.classList.add('is-quiet-focus');
trigger.addEventListener('blur', function off(){
trigger.classList.remove('is-quiet-focus');
trigger.removeEventListener('blur', off);
});
}
try { trigger.focus({ preventScroll: true }); } catch (_) {}
});
})();
(function () {
var sw = document.querySelector('.lang-sw');
if (!sw) return;
var btn = sw.querySelector('summary');
var bar = sw.closest('.topbar');
var y = 0;
function close(focus) {
if (!sw.open) return;
sw.open = false;
if (focus && btn) { try { btn.focus({ preventScroll: true }); } catch (_) { btn.focus(); } }
}
sw.addEventListener('toggle', function () {
if (bar) bar.classList.toggle('is-lang-open', sw.open);
y = window.pageYOffset || 0;
});
sw.addEventListener('click', function (e) {
if (e.target.closest && e.target.closest('.lang-sw__cur')) close(false);
});
document.addEventListener(window.PointerEvent ? 'pointerdown' : 'click', function (e) {
if (sw.open && !sw.contains(e.target)) close(false);
});
document.addEventListener('keydown', function (e) {
if ((e.key !== 'Escape' && e.key !== 'Esc') || !sw.open) return;
close(!document.querySelector('dialog[open]') && sw.contains(document.activeElement));
});
document.addEventListener('focusin', function (e) {
if (sw.open && !sw.contains(e.target)) close(false);
});
window.addEventListener('scroll', function () {
if (sw.open && Math.abs((window.pageYOffset || 0) - y) > 24) close(false);
}, { passive: true });
window.addEventListener('pageshow', function (e) { if (e.persisted) close(false); });
})();
