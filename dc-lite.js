/* Cuneo site runtime: renders the page templates and keeps the demos interactive. */
(function () {
  var pending = false;
  var DC = { schedule: function () { if (pending) return; pending = true; requestAnimationFrame(function () { pending = false; render(); }); } };
  window.DC = DC;

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(o) { this.state = Object.assign({}, this.state, typeof o === 'function' ? o(this.state) : o); DC.schedule(); }
    forceUpdate() { DC.schedule(); }
  }

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var EVENTS = { onclick: 'click', onchange: 'input', oninput: 'input', onsubmit: 'submit', onkeydown: 'keydown' };
  var comps = {}, instances = {};

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var v = scope, parts = path.split('.');
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function single(s) { var m = (s || '').match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/); return m ? m[1] : null; }
  function interp(s, scope) { return s.replace(HOLE, function (_, p) { var v = lookup(p, scope); return v == null ? '' : String(v); }); }
  function camel(s) { return s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }

  function getComp(name) {
    if (comps[name]) return comps[name];
    var tpl = document.getElementById('t-' + name), sc = document.getElementById('s-' + name);
    var Cls = new Function('DCLogic', sc.textContent + '\nreturn Component;')(DCLogic);
    var defaults = {};
    try {
      var dp = JSON.parse(sc.getAttribute('data-props') || '{}');
      for (var k in dp) if (k[0] !== '$' && dp[k] && 'default' in dp[k]) defaults[k] = dp[k].default;
    } catch (e) {}
    return (comps[name] = { tpl: tpl, Cls: Cls, defaults: defaults });
  }

  function renderComp(name, props, key, out) {
    var c = getComp(name), inst = instances[key];
    if (!inst) inst = instances[key] = new c.Cls(props);
    inst.props = props;
    var vals = inst.renderVals ? inst.renderVals() : {};
    renderChildren(c.tpl.content, vals, out, key);
  }
  function renderChildren(src, scope, out, key) {
    var kids = src.childNodes;
    for (var i = 0; i < kids.length; i++) renderNode(kids[i], scope, out, key);
  }
  function renderNode(n, scope, out, key) {
    if (n.nodeType === 3) { out.appendChild(document.createTextNode(interp(n.nodeValue, scope))); return; }
    if (n.nodeType !== 1) return;
    var tag = n.localName;
    if (tag === 'sc-for') {
      var list = lookup(single(n.getAttribute('list')), scope) || [], as = n.getAttribute('as') || 'item';
      list.forEach(function (it, i) { var s = Object.create(scope); s[as] = it; s.$index = i; renderChildren(n, s, out, key); });
      return;
    }
    if (tag === 'sc-if') { if (lookup(single(n.getAttribute('value')), scope)) renderChildren(n, scope, out, key); return; }
    if (tag === 'dc-import') {
      var props = {}, name = null;
      for (var j = 0; j < n.attributes.length; j++) {
        var a = n.attributes[j];
        if (a.name === 'name') { name = a.value; continue; }
        if (a.name.indexOf('hint-') === 0) continue;
        var sp = single(a.value);
        props[camel(a.name)] = sp !== null ? lookup(sp, scope) : interp(a.value, scope);
      }
      renderComp(name, Object.assign({}, getComp(name).defaults, props), key + '/' + name, out);
      return;
    }
    if (tag === 'helmet') return;
    var el = document.createElementNS(n.namespaceURI, n.localName);
    for (var k = 0; k < n.attributes.length; k++) {
      var at = n.attributes[k], lname = at.name.toLowerCase();
      if (EVENTS[lname]) { el.__ev = el.__ev || {}; el.__ev[EVENTS[lname]] = lookup(single(at.value) || '', scope); continue; }
      if (lname.indexOf('hint-') === 0) continue;
      var val = interp(at.value, scope);
      el.setAttribute(at.name, val);
      if (lname === 'value' && (tag === 'input' || tag === 'textarea')) el.value = val;
    }
    renderChildren(n, scope, el, key);
    out.appendChild(el);
  }

  function bind(el) {
    if (!el.__ev) return;
    el.__b = el.__b || {};
    Object.keys(el.__ev).forEach(function (t) {
      if (el.__b[t]) return;
      el.__b[t] = 1;
      el.addEventListener(t, function (e) { var f = el.__ev && el.__ev[t]; if (typeof f === 'function') f(e); });
    });
  }
  function bindAll(el) { if (el.nodeType !== 1) return; bind(el); for (var i = 0; i < el.children.length; i++) bindAll(el.children[i]); }

  function morph(a, b) {
    var an = Array.prototype.slice.call(a.childNodes), bn = Array.prototype.slice.call(b.childNodes);
    for (var i = 0; i < bn.length; i++) {
      var x = an[i], y = bn[i];
      if (!x) { a.appendChild(y); bindAll(y); continue; }
      if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) { a.replaceChild(y, x); bindAll(y); continue; }
      if (x.nodeType === 3) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; continue; }
      if (x.nodeType !== 1) continue;
      var xa = Array.prototype.slice.call(x.attributes);
      for (var p = 0; p < xa.length; p++) if (!y.hasAttribute(xa[p].name)) x.removeAttribute(xa[p].name);
      for (var q = 0; q < y.attributes.length; q++) { var ya = y.attributes[q]; if (x.getAttribute(ya.name) !== ya.value) x.setAttribute(ya.name, ya.value); }
      x.__ev = y.__ev; bind(x);
      if ((x.tagName === 'INPUT' || x.tagName === 'TEXTAREA') && y.hasAttribute('value') && document.activeElement !== x && x.value !== y.getAttribute('value')) x.value = y.getAttribute('value');
      morph(x, y);
    }
    for (var r = an.length - 1; r >= bn.length; r--) a.removeChild(an[r]);
  }

  function render() {
    var root = document.getElementById('app'), frag = document.createElement('div');
    renderComp('Page', {}, 'Page', frag);
    if (!root.__init) {
      root.__init = 1;
      while (frag.firstChild) { var c = frag.firstChild; root.appendChild(c); bindAll(c); }
      if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
    } else morph(root, frag);
  }
  render();
})();
