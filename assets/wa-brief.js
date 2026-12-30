(function () {
'use strict';
var box = document.querySelector('.wa-brief');
if (!box) return;
var tail = box.getAttribute('data-tail');
if (!tail) {
document.documentElement.classList.add('wa-brief-off');
return;
}
var TAIL = '.%20' + tail;
var PLACES = { 'sell-head': 1, card: 1, 'mid-cta': 1, 'body-cta': 1, reviews: 1, 'final': 1, sticky: 1, brief: 1 };
var go = box.querySelector('.wa-brief__go');
var st = box.querySelector('.wa-brief__status');
var inputs = [].slice.call(box.querySelectorAll('input[type="radio"]'));
var was = [];
var cur = '';
var fresh = null;
function links() {
return [].filter.call(document.querySelectorAll('a[data-cta][href*="wa.me/"]'), function (a) {
return PLACES[a.getAttribute('data-cta')] === 1;
});
}
function sync() {
var says = [];
inputs.forEach(function (i, n) {
was[n] = i.checked;
if (i.checked) says.push(i.getAttribute('data-say') || '');
});
var ins = says.map(function (s) { return '.%20' + encodeURIComponent(s); }).join('');
links().forEach(function (a) {
var h = a.getAttribute('href') || '';
var at = h.lastIndexOf(TAIL);
if (at < 0) return;
var head = h.slice(0, at);
if (cur && head.slice(-cur.length) === cur) head = head.slice(0, -cur.length);
a.setAttribute('href', head + ins + h.slice(at));
if (ins) a.setAttribute('aria-describedby', 'wa-brief-status');
else a.removeAttribute('aria-describedby');
});
var changed = ins !== cur;
cur = ins;
if (go) go.hidden = !says.length;
if (!changed) return;
if (st) {
st.textContent = says.length
? (st.getAttribute('data-added') || '').split('{text}').join(says.join('. '))
: (st.getAttribute('data-none') || '');
}
document.dispatchEvent(new Event('krepko:wa-buttons'));
}
var held = null;
var clicked = false;
box.addEventListener('click', function (e) {
var n = inputs.indexOf(e.target);
if (n < 0) return;
clicked = true;
if (was[n] && fresh !== e.target) e.target.checked = false;
sync();
});
box.addEventListener('keydown', function (e) {
if ((e.key !== ' ' && e.key !== 'Spacebar') || e.repeat) return;
held = inputs.indexOf(e.target) >= 0 && e.target.checked ? e.target : null;
clicked = false;
});
box.addEventListener('keyup', function (e) {
if (e.key !== ' ' && e.key !== 'Spacebar') return;
var t = held;
held = null;
if (!t || t !== e.target) return;
setTimeout(function () {
if (clicked || !t.checked) return;
t.checked = false;
sync();
}, 0);
});
box.addEventListener('change', function (e) {
fresh = e.target;
setTimeout(function () { fresh = null; }, 0);
sync();
});
window.addEventListener('pageshow', sync);
box.classList.add('is-on');
sync();
})();
