(function () {
if (window.__krepkoReviewsCarousel) return;
window.__krepkoReviewsCarousel = true;
})();
if (!window.__krepkoReviewsCarouselRan) {
window.__krepkoReviewsCarouselRan = true;
(function () {
'use strict';
var carousels = document.querySelectorAll('.home-reviews__carousel');
if (!carousels.length || !('IntersectionObserver' in window)) return;
Array.prototype.forEach.call(carousels, function (track) {
var cards = track.querySelectorAll('.review-card');
if (cards.length < 2) return;
var dots = document.createElement('div');
dots.className = 'home-reviews__dots';
dots.setAttribute('aria-hidden', 'true');
var buttons = [];
Array.prototype.forEach.call(cards, function (card) {
var b = document.createElement('button');
b.type = 'button';
b.className = 'home-reviews__dot';
b.addEventListener('click', function () {
var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
card.scrollIntoView({ behavior: still ? 'auto' : 'smooth', inline: 'start', block: 'nearest' });
});
dots.appendChild(b);
buttons.push(b);
});
track.parentNode.insertBefore(dots, track.nextSibling);
buttons[0].classList.add('is-active');
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (entry) {
if (!entry.isIntersecting) return;
var idx = Array.prototype.indexOf.call(cards, entry.target);
if (idx < 0) return;
buttons.forEach(function (b, i) {
b.classList.toggle('is-active', i === idx);
});
});
}, { root: track, threshold: 0.6 });
Array.prototype.forEach.call(cards, function (card) { io.observe(card); });
});
})();
(function(){
var track = document.getElementById('rv-track');
var prev = document.getElementById('rv-prev');
var next = document.getElementById('rv-next');
if (!track) return;
var cards = track.querySelectorAll('.rv');
var idx = 0;
function perRow(){
var w = cards.length ? cards[0].offsetWidth : 0;
return w ? Math.max(1, Math.round(track.clientWidth / w)) : 1;
}
function lastStart(){ return Math.max(0, cards.length - perRow()); }
function pos(i){ return cards[i].offsetLeft - cards[0].offsetLeft; }
var dots = null, dotBtns = [];
if (cards.length > 1) {
dots = document.createElement('div');
dots.className = 'rv-dots';
Array.prototype.forEach.call(cards, function (c, i) {
var b = document.createElement('button');
b.type = 'button';
var lang = (document.documentElement.getAttribute('lang') || '').slice(0, 2);
var DOT = { uk: 'Відгук ', es: 'Opinión ', en: 'Review ' }[lang] || 'Отзыв ';
b.setAttribute('aria-label', DOT + (i + 1));
b.addEventListener('click', function () { go(i); });
dots.appendChild(b); dotBtns.push(b);
});
track.parentNode.insertBefore(dots, track.nextSibling);
}
var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var lock = -1, lockT = 0;
function go(i){
idx = Math.max(0, Math.min(lastStart(), i));
lock = idx;
clearTimeout(lockT);
lockT = setTimeout(function () {
lock = -1;
var n = nearest();
if (n !== idx) { idx = n; sync(); }
}, 1200);
track.scrollTo({ left: pos(idx), behavior: reduce ? 'auto' : 'smooth' });
sync();
}
function sync(){
if (prev) prev.disabled = idx <= 0;
if (next) next.disabled = idx >= lastStart();
dotBtns.forEach(function (b, i) {
b.classList.toggle('is-on', i === idx);
if (i === idx) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
});
}
if (prev) prev.addEventListener('click', function(){ var p = perRow(); go((Math.ceil(idx / p) - 1) * p); });
if (next) next.addEventListener('click', function(){ var p = perRow(); go((Math.floor(idx / p) + 1) * p); });
var raf = 0;
function nearest(){
var x = track.scrollLeft, best = 0, bd = 1e9;
Array.prototype.forEach.call(cards, function (c, i) {
var d = Math.abs(pos(i) - x);
if (d < bd) { bd = d; best = i; }
});
return best;
}
track.addEventListener('scroll', function(){
if (raf) return;
raf = requestAnimationFrame(function(){
raf = 0;
var n = nearest();
if (lock >= 0) {
if (n !== lock) return;
lock = -1; clearTimeout(lockT);
}
if (n !== idx) { idx = n; sync(); }
});
}, {passive: true});
window.addEventListener('resize', function(){
idx = Math.min(idx, lastStart());
track.scrollLeft = cards[idx] ? pos(idx) : 0;
sync();
}, {passive: true});
sync();
})();
}
