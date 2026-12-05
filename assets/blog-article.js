(function () {
var CATS = {
vnzh: 'ВНЖ и статус', docs: 'Документы', finance: 'Деньги',
work: 'Работа', life: 'Жизнь здесь', social: 'Соцвопросы'
};
function toc() {
var box = document.querySelector('details.article-toc');
if (box) {
var mq = window.matchMedia('(max-width: 1099px)');
var sync = function () { box.open = !mq.matches; };
sync();
if (mq.addEventListener) mq.addEventListener('change', sync);
}
var links = document.querySelectorAll('.article-toc a[href^="#"]');
if (!links.length) return;
var map = {}, heads = [];
links.forEach(function (a) {
var id = hashId(a.getAttribute('href'));
if (!map[id]) {
map[id] = [];
var h = document.getElementById(id);
if (h) heads.push(h);
}
map[id].push(a);
});
if (!heads.length) return;
heads.sort(function (a, b) {
return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
});
var TOL = 24, line = 0, current = null;
var lock = null, lockHard = false, userMoved = false, queued = false;
var root = document.scrollingElement || document.documentElement;
function measure() {
var pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
var mar = parseFloat(getComputedStyle(heads[0]).scrollMarginTop) || 0;
if (!pad && !mar) {
var bar = document.querySelector('.site-nav, header');
mar = bar ? bar.getBoundingClientRect().height : 0;
}
line = pad + mar;
}
function setActive(id) {
if (id === current) return;
if (current) (map[current] || []).forEach(function (a) {
a.classList.remove('is-on');
a.removeAttribute('aria-current');
});
current = id;
if (id) (map[id] || []).forEach(function (a) {
a.classList.add('is-on');
a.setAttribute('aria-current', 'location');
});
}
function byPosition() {
var vh = window.innerHeight, id = null;
for (var i = 0; i < heads.length; i++) {
if (heads[i].getBoundingClientRect().top <= line + TOL) id = heads[i].id;
else break;
}
if (root.scrollTop + vh >= root.scrollHeight - 2) {
var last = heads[heads.length - 1], r = last.getBoundingClientRect();
if (r.top < vh && r.bottom > 0) id = last.id;
}
return id;
}
function update() {
queued = false;
if (lock && !lockHard) {
var h = document.getElementById(lock);
var t = h ? h.getBoundingClientRect().top : -1e9;
var atEnd = root.scrollTop + window.innerHeight >= root.scrollHeight - 2;
if (!(Math.abs(t - line) <= TOL || (atEnd && t >= 0 && t < window.innerHeight))) lock = null;
}
setActive(lock || byPosition());
}
function schedule() {
if (queued) return;
queued = true;
window.requestAnimationFrame(update);
}
document.addEventListener('click', function (e) {
if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
var a = e.target.closest && e.target.closest('.article-toc a[href^="#"]');
if (!a) return;
var id = hashId(a.getAttribute('href'));
if (!map[id] || !document.getElementById(id)) return;
lock = id; lockHard = true; userMoved = false;
setActive(id);
});
['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (type) {
window.addEventListener(type, function () { if (lock) userMoved = true; },
{ passive: true, capture: true });
});
window.addEventListener('scroll', function () {
if (lock && lockHard && userMoved) lock = null;
schedule();
}, { passive: true });
function fromAddress() {
var id = hashId(location.hash);
if (id && id === lock) return;
lock = id && map[id] ? id : null;
lockHard = false;
schedule();
}
window.addEventListener('hashchange', fromAddress);
window.addEventListener('popstate', fromAddress);
window.addEventListener('resize', function () { measure(); schedule(); }, { passive: true });
window.addEventListener('load', schedule);
function navType() {
try {
var n = performance.getEntriesByType('navigation')[0];
if (n && n.type) return n.type;
} catch (e) {}
return 'navigate';
}
measure();
var first = hashId(location.hash);
if (first && map[first] && document.getElementById(first) && navType() === 'navigate') {
lock = first; lockHard = true; userMoved = false;
} else if (location.hash) fromAddress();
update();
}
function hashId(h) {
h = (h || '').replace(/^#/, '');
try { return decodeURIComponent(h); } catch (e) { return h; }
}
function more() {
var nav = document.getElementById('cat-nav');
var box = document.getElementById('related-articles');
var navReady = !nav || nav.children.length > 0;
var boxReady = !box || box.children.length > 0;
if (navReady && boxReady) return;
if (typeof ARTICLES === 'undefined') return;
var slug = location.pathname.replace(/\/$/, '').split('/').pop().replace('.html', '');
var cur = ARTICLES.find(function (a) { return a.slug === slug; });
if (!cur) return;
var rel = related(cur, 3);
if (!navReady) {
nav.className = 'article-topics';
nav.innerHTML = '<span class="article-topics__label">Темы блога</span>' +
Object.keys(CATS).map(function (id) {
return '<a class="article-topics__link' + (id === cur.cat ? ' is-on' : '') +
'" href="/blog/?cat=' + id + '">' + CATS[id] + '</a>';
}).join('');
}
if (boxReady || !rel.length) return;
box.className = 'article-more__grid';
box.innerHTML = rel.map(function (a) {
var tags = a.tag.split('·').map(function (t) {
return '<span class="blog-card__tag">' + t.trim() + '</span>';
}).join('');
return '<a class="blog-card" data-cat="' + a.cat + '" href="/blog/' + a.slug + '/">' +
'<span class="blog-card__body">' +
'<span class="blog-card__tags">' + tags + '</span>' +
'<span class="blog-card__title">' + a.title + '</span>' +
'<span class="blog-card__date">~' + a.time + ' мин чтения</span>' +
'</span></a>';
}).join('');
box.insertAdjacentHTML('beforebegin', '<h2 class="article-more__h">Читайте также</h2>');
}
function tagParts(a) {
var out = {};
String(a.tag || '').split('·').forEach(function (t) {
t = t.trim();
if (t) out[t] = true;
});
return out;
}
var L = 'a-z0-9а-яёіїєґ';
var UA_WORD = new RegExp('(?:^|[^' + L + '])(?:дія|дия)(?![' + L + '])');
var RU_WORD = new RegExp('(?:^|[^' + L + '])(?:рф|росія|росії|росію|росією|rusia|russia)(?![' + L + '])');
function country(a) {
var slug = String(a.slug || '').toLowerCase();
var text = (slug + ' ' + (a.title || '') + ' ' + (a.tag || '')).toLowerCase();
var ua = /украин|україн|пфу|ukrain|ucrani/.test(text) || UA_WORD.test(text) ||
/временн[а-яё]*[ \u00a0]+защит/.test(text);
var ru = /росси/.test(text) || RU_WORD.test(text) || slug.indexOf('rossi') >= 0;
if (ua && ru) return 'both';
return ua ? 'ua' : ru ? 'ru' : null;
}
function side(c) { return c === 'both' ? null : c; }
var SLUG_STOP = ('v iz na dlya po o ot s u i k za do bez ili kak chto esli pod cherez ' +
'gde ne net de la el en y drugoy kazhdye goda let delat ' +
'certificado prodlenie social').split(' ');
var SLUG_ALIASES = [['empadron', 'padron']];
function slugStems(a) {
var out = [];
String(a.slug || '').toLowerCase().split('-').forEach(function (w) {
for (var j = 0; j < SLUG_ALIASES.length; j++) {
if (w.indexOf(SLUG_ALIASES[j][0]) === 0) {
w = SLUG_ALIASES[j][1] + w.slice(SLUG_ALIASES[j][0].length);
break;
}
}
if (!w || /^\d+$/.test(w) || SLUG_STOP.indexOf(w) >= 0 ||
w.indexOf('ispan') === 0 || w.indexOf('dokument') === 0 ||
w.indexOf('notar') === 0) return;
var stem = w.slice(0, 5);
if (out.indexOf(stem) < 0) out.push(stem);
});
return out;
}
function stemsMatch(a, b) {
return a === b || (a.length === 4 && b.indexOf(a) === 0) ||
(b.length === 4 && a.indexOf(b) === 0);
}
function sharedStems(a, b) {
var left = a.filter(function (x) { return b.some(function (y) { return stemsMatch(x, y); }); });
var right = b.filter(function (y) { return a.some(function (x) { return stemsMatch(x, y); }); });
return Math.min(left.length, right.length, 3);
}
function related(cur, n) {
var idx = ARTICLES.indexOf(cur), total = ARTICLES.length;
var parts = tagParts(cur), own = side(country(cur)), stems = slugStems(cur), scored = [];
ARTICLES.forEach(function (a, i) {
if (i === idx || a.slug === cur.slug) return;
var c = country(a);
if (own && c && c !== own) return;
var tp = tagParts(a), score = a.cat === cur.cat ? 1 : 0;
Object.keys(parts).forEach(function (t) { if (tp[t]) score += 2; });
score += 2 * sharedStems(stems, slugStems(a));
scored.push({ a: a, c: side(c), score: score, dist: ((i - idx) % total + total) % total });
});
scored.sort(function (x, y) { return y.score - x.score || x.dist - y.dist; });
var out = [], seen = own, slugs = {};
for (var k = 0; k < scored.length && out.length < n; k++) {
var s = scored[k];
if (slugs[s.a.slug] || (s.c && seen && s.c !== seen)) continue;
slugs[s.a.slug] = true;
seen = seen || s.c;
out.push(s.a);
}
return out;
}
function init() {
toc();
more();
document.addEventListener('touchstart', function () {}, { passive: true });
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', init);
} else {
init();
}
})();
