/*
 * dc-lite.js — a small runtime that runs Design Component (.dc.html) boards
 * outside the design canvas.
 *
 * Page contract (produced by the build step):
 *   <div id="dc-root"></div>
 *   <script type="text/x-dc-template" id="dc-tpl"> …template markup… </script>
 *   <script type="text/x-dc" id="dc-logic" data-props='{…}'> class Component extends DCLogic {…} </script>
 *   morphdom (assets/morphdom-umd.min.js) loaded before this file.
 *
 * Supports: {{dotted.path}} holes (text, whole-value attributes, mixed attributes),
 * <sc-for list as> with $index, <sc-if value>, SVG namespace, controlled
 * value/checked, and React-style events (onClick, onChange, onDrag*, onDrop,
 * onSubmit, onKeyDown, onInput, onFocus, onBlur).
 */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var VOID = { area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, source: 1, track: 1, wbr: 1 };
  var RAW_TEXT = { style: 1, script: 1 };

  // ---------- entity decoding ----------
  var decoder = document.createElement('textarea');
  function decode(s) {
    if (s.indexOf('&') === -1) return s;
    decoder.innerHTML = s;
    return decoder.value;
  }

  // ---------- template parser (well-formed markup → tree) ----------
  function parse(src) {
    var root = { type: 'el', tag: '#root', attrs: [], children: [] };
    var stack = [root];
    var i = 0, n = src.length;
    function top() { return stack[stack.length - 1]; }
    while (i < n) {
      var lt = src.indexOf('<', i);
      if (lt === -1) lt = n;
      if (lt > i) top().children.push({ type: 'text', raw: decode(src.slice(i, lt)) });
      if (lt >= n) break;
      if (src.startsWith('<!--', lt)) {
        var ce = src.indexOf('-->', lt + 4);
        i = ce === -1 ? n : ce + 3;
        continue;
      }
      if (src.startsWith('<!', lt)) { i = src.indexOf('>', lt) + 1; continue; }
      if (src[lt + 1] === '/') {
        var gt = src.indexOf('>', lt);
        var name = src.slice(lt + 2, gt).trim().toLowerCase();
        for (var k = stack.length - 1; k > 0; k--) {
          if (stack[k].tag === name) { stack.length = k; break; }
        }
        i = gt + 1;
        continue;
      }
      // start tag
      var j = lt + 1;
      while (j < n && /[^\s/>]/.test(src[j])) j++;
      var tag = src.slice(lt + 1, j);
      var lower = tag.toLowerCase();
      var attrs = [];
      var selfClose = false;
      while (j < n) {
        while (j < n && /\s/.test(src[j])) j++;
        if (src[j] === '>') { j++; break; }
        if (src[j] === '/' && src[j + 1] === '>') { selfClose = true; j += 2; break; }
        var as = j;
        while (j < n && /[^\s=>\/]/.test(src[j])) j++;
        var aname = src.slice(as, j);
        while (j < n && /\s/.test(src[j])) j++;
        var aval = null;
        if (src[j] === '=') {
          j++;
          while (j < n && /\s/.test(src[j])) j++;
          var q = src[j];
          if (q === '"' || q === "'") {
            var e = src.indexOf(q, j + 1);
            aval = decode(src.slice(j + 1, e));
            j = e + 1;
          } else {
            var vs = j;
            while (j < n && /[^\s>]/.test(src[j])) j++;
            aval = decode(src.slice(vs, j));
          }
        }
        if (aname) attrs.push([aname, aval === null ? '' : aval]);
      }
      var node = { type: 'el', tag: lower, rawTag: tag, attrs: attrs, children: [] };
      top().children.push(node);
      if (RAW_TEXT[lower] && !selfClose) {
        var close = src.toLowerCase().indexOf('</' + lower, j);
        if (close === -1) close = n;
        node.children.push({ type: 'text', raw: src.slice(j, close), rawText: true });
        i = src.indexOf('>', close) + 1 || n;
        continue;
      }
      if (!selfClose && !VOID[lower]) stack.push(node);
      i = j;
    }
    return root;
  }

  // ---------- holes ----------
  var HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;
  var WHOLE = /^\{\{\s*([^}]*?)\s*\}\}$/;

  function lookup(expr, scope) {
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (expr === 'null') return null;
    if (expr === 'undefined') return undefined;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    if (/^(['"]).*\1$/.test(expr)) return expr.slice(1, -1);
    var parts = expr.split('.');
    var cur;
    for (var s = scope.length - 1; s >= 0; s--) {
      if (scope[s] && Object.prototype.hasOwnProperty.call(scope[s], parts[0])) { cur = scope[s][parts[0]]; break; }
    }
    for (var p = 1; p < parts.length; p++) {
      if (cur === null || cur === undefined) return undefined;
      cur = cur[parts[p]];
    }
    return cur;
  }
  function str(v) { return v === null || v === undefined || v === false ? '' : String(v); }
  function interp(text, scope) {
    return text.replace(HOLE, function (_, e) { return str(lookup(e, scope)); });
  }

  // ---------- events ----------
  var EVENT_MAP = {
    onclick: 'click', ondragstart: 'dragstart', ondragend: 'dragend', ondragover: 'dragover',
    ondragleave: 'dragleave', ondragenter: 'dragenter', ondrop: 'drop', onsubmit: 'submit',
    onkeydown: 'keydown', onkeyup: 'keyup', oninput: 'input', onfocus: 'focusin', onblur: 'focusout',
    onmouseenter: 'mouseover', onmouseleave: 'mouseout', ondoubleclick: 'dblclick'
  };
  function changeEventFor(tag, type) {
    if (tag === 'select') return 'change';
    if (tag === 'input' && /^(checkbox|radio|file)$/i.test(type || '')) return 'change';
    return 'input';
  }

  // ---------- renderer ----------
  function Renderer(rootEl, ast) {
    this.rootEl = rootEl;
    this.ast = ast;
    this.handlers = {};
    this.hid = 0;
  }
  Renderer.prototype.build = function (vals) {
    this.handlers = {};
    this.hid = 0;
    var frag = document.createElement('div');
    frag.id = this.rootEl.id;
    this.post = [];
    this.renderChildren(this.ast.children, frag, [vals], false);
    return frag;
  };
  Renderer.prototype.renderChildren = function (children, parent, scope, inSvg) {
    for (var c = 0; c < children.length; c++) this.renderNode(children[c], parent, scope, inSvg);
  };
  Renderer.prototype.renderNode = function (node, parent, scope, inSvg) {
    if (node.type === 'text') {
      var t = node.rawText ? node.raw : interp(node.raw, scope);
      if (t) parent.appendChild(document.createTextNode(t));
      return;
    }
    var tag = node.tag;
    if (tag === 'sc-if') {
      var cond = null;
      for (var a = 0; a < node.attrs.length; a++) if (node.attrs[a][0] === 'value') cond = node.attrs[a][1];
      var m = cond && cond.match(WHOLE);
      var v = m ? lookup(m[1], scope) : cond;
      if (v) this.renderChildren(node.children, parent, scope, inSvg);
      return;
    }
    if (tag === 'sc-for') {
      var listExpr = null, as = 'item';
      for (var b = 0; b < node.attrs.length; b++) {
        if (node.attrs[b][0] === 'list') listExpr = node.attrs[b][1];
        if (node.attrs[b][0] === 'as') as = node.attrs[b][1];
      }
      var lm = listExpr && listExpr.match(WHOLE);
      var list = lm ? lookup(lm[1], scope) : null;
      if (list && list.length) {
        for (var idx = 0; idx < list.length; idx++) {
          var frame = { $index: idx };
          frame[as] = list[idx];
          this.renderChildren(node.children, parent, scope.concat([frame]), inSvg);
        }
      }
      return;
    }
    var svg = inSvg || tag === 'svg';
    var el = svg ? document.createElementNS(SVG_NS, node.rawTag) : document.createElement(tag);
    var controlled = null;
    var checked = null;
    var typeAttr = null;
    for (var t2 = 0; t2 < node.attrs.length; t2++) if (node.attrs[t2][0].toLowerCase() === 'type') typeAttr = node.attrs[t2][1];
    for (var i = 0; i < node.attrs.length; i++) {
      var name = node.attrs[i][0];
      var raw = node.attrs[i][1];
      if (/^hint-/.test(name)) continue;
      var lname = name.toLowerCase();
      var whole = raw.match(WHOLE);
      var val = whole ? lookup(whole[1], scope) : (raw.indexOf('{{') > -1 ? interp(raw, scope) : raw);
      if (lname.indexOf('on') === 0 && lname.length > 2) {
        if (typeof val !== 'function') continue;
        var evt = lname === 'onchange' ? changeEventFor(tag, typeAttr) : EVENT_MAP[lname];
        if (!evt) evt = lname.slice(2);
        var id = 'h' + (this.hid++);
        this.handlers[id] = val;
        el.setAttribute('data-dc-on-' + evt, id);
        continue;
      }
      if (lname === 'classname') lname = 'class';
      if (lname === 'htmlfor') lname = 'for';
      if (!svg && (tag === 'input' || tag === 'textarea' || tag === 'select') && lname === 'value') {
        controlled = str(val);
        el.setAttribute('data-dc-controlled', '1');
        if (tag === 'input') el.setAttribute('value', controlled);
        continue;
      }
      if (!svg && tag === 'input' && lname === 'checked') {
        checked = !!(val && val !== 'false');
        el.setAttribute('data-dc-controlled', '1');
        if (checked) el.setAttribute('checked', '');
        continue;
      }
      if (val === false || val === null || val === undefined) continue;
      if (val === true) val = lname.indexOf('aria-') === 0 || lname.indexOf('data-') === 0 ? 'true' : '';
      if (typeof val === 'object' || typeof val === 'function') continue;
      try { el.setAttribute(svg ? name : lname, String(val)); } catch (e) { /* invalid attribute name */ }
    }
    if (tag === 'template') { parent.appendChild(el); return; }
    this.renderChildren(node.children, el, scope, svg && tag !== 'foreignobject');
    if (controlled !== null) {
      if (tag === 'textarea') { el.textContent = controlled; el.value = controlled; }
      else if (tag === 'select') {
        var opts = el.querySelectorAll('option');
        for (var o = 0; o < opts.length; o++) {
          var ov = opts[o].hasAttribute('value') ? opts[o].getAttribute('value') : opts[o].textContent;
          if (ov === controlled) opts[o].setAttribute('selected', ''); else opts[o].removeAttribute('selected');
        }
        el.value = controlled;
      } else el.value = controlled;
    }
    if (checked !== null) el.checked = checked;
    parent.appendChild(el);
  };

  // ---------- component base ----------
  function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  }
  DCLogic.prototype.setState = function (partial, cb) {
    var next = typeof partial === 'function' ? partial(this.state, this.props) : partial;
    if (next) this.state = Object.assign({}, this.state, next);
    if (this.__host) this.__host.schedule(cb ? cb.bind(this) : null);
  };
  DCLogic.prototype.forceUpdate = function (cb) {
    if (this.__host) this.__host.schedule(cb ? cb.bind(this) : null);
  };
  DCLogic.prototype.renderVals = function () { return {}; };
  window.DCLogic = DCLogic;

  // ---------- host ----------
  function Host(rootEl, tplSrc, logicSrc, props) {
    this.rootEl = rootEl;
    this.renderer = new Renderer(rootEl, parse(tplSrc));
    var Component = new Function('DCLogic', '"use strict";\n' + logicSrc + '\n;return typeof Component !== "undefined" ? Component : null;')(DCLogic);
    if (!Component) throw new Error('dc-lite: no Component class found');
    this.comp = new Component(props);
    if (!this.comp.props) this.comp.props = props;
    if (!this.comp.state) this.comp.state = {};
    this.comp.__host = this;
    this.pending = false;
    this.callbacks = [];
    this.bindEvents();
  }
  Host.prototype.schedule = function (cb) {
    if (cb) this.callbacks.push(cb);
    if (this.pending) return;
    this.pending = true;
    var self = this;
    Promise.resolve().then(function () { self.pending = false; self.render(); });
  };
  Host.prototype.render = function () {
    var vals;
    try { vals = this.comp.renderVals() || {}; }
    catch (e) { console.error('dc-lite renderVals failed', e); return; }
    var next = this.renderer.build(vals);
    var morph = window.morphdom;
    if (!this.mounted || !morph) {
      this.rootEl.replaceWith(next);
      this.rootEl = next;
      this.renderer.rootEl = next;
    } else {
      morph(this.rootEl, next, {
        onBeforeElUpdated: function (fromEl, toEl) {
          var tag = fromEl.nodeName;
          if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
            var isControlled = toEl.hasAttribute('data-dc-controlled');
            if (!isControlled || fromEl === document.activeElement) {
              // keep what the person has typed / picked
              if (tag === 'INPUT' && /^(checkbox|radio)$/i.test(fromEl.type)) {
                if (!isControlled) toEl.checked = fromEl.checked;
              } else if (tag !== 'INPUT' || fromEl.type !== 'file') {
                toEl.value = fromEl.value;
                if (tag === 'TEXTAREA') toEl.textContent = fromEl.value;
              }
            }
          }
          return true;
        }
      });
      // morphdom does not always push property values for controlled fields: enforce
      var ctrls = this.rootEl.querySelectorAll('[data-dc-controlled]');
      for (var c = 0; c < ctrls.length; c++) {
        var el = ctrls[c];
        if (el === document.activeElement) continue;
        if (el.nodeName === 'INPUT' && /^(checkbox|radio)$/i.test(el.type)) el.checked = el.hasAttribute('checked');
        else if (el.nodeName === 'TEXTAREA') { if (el.value !== el.textContent) el.value = el.textContent; }
        else if (el.nodeName === 'SELECT') {
          var sel = el.querySelector('option[selected]');
          if (sel && el.value !== sel.value) el.value = sel.value;
        } else if (el.nodeName === 'INPUT' && el.type !== 'file') {
          var want = el.getAttribute('value') || '';
          if (el.value !== want) el.value = want;
        }
      }
    }
    var first = !this.mounted;
    this.mounted = true;
    var cbs = this.callbacks; this.callbacks = [];
    if (first && typeof this.comp.componentDidMount === 'function') {
      try { this.comp.componentDidMount(); } catch (e) { console.error(e); }
    } else if (!first && typeof this.comp.componentDidUpdate === 'function') {
      try { this.comp.componentDidUpdate(); } catch (e2) { console.error(e2); }
    }
    for (var k = 0; k < cbs.length; k++) { try { cbs[k](); } catch (e3) { console.error(e3); } }
  };
  Host.prototype.bindEvents = function () {
    var self = this;
    var types = ['click', 'input', 'change', 'dragstart', 'dragend', 'dragover', 'dragenter', 'dragleave', 'drop', 'submit', 'keydown', 'keyup', 'focusin', 'focusout', 'dblclick', 'mouseover', 'mouseout'];
    types.forEach(function (type) {
      document.addEventListener(type, function (native) { self.dispatch(type, native); }, false);
    });
  };
  Host.prototype.dispatch = function (type, native) {
    var root = this.rootEl;
    var node = native.target;
    if (!root || !node || !root.contains(node)) return;
    var attr = 'data-dc-on-' + type;
    var stopped = false;
    while (node && node !== root.parentNode && !stopped) {
      if (node.nodeType === 1 && node.hasAttribute && node.hasAttribute(attr)) {
        var fn = this.renderer.handlers[node.getAttribute(attr)];
        if (typeof fn === 'function') {
          var ev = {
            type: type === 'input' ? 'change' : type,
            target: native.target,
            currentTarget: node,
            relatedTarget: native.relatedTarget || null,
            dataTransfer: native.dataTransfer || null,
            key: native.key, code: native.code,
            shiftKey: native.shiftKey, ctrlKey: native.ctrlKey, metaKey: native.metaKey, altKey: native.altKey,
            clientX: native.clientX, clientY: native.clientY,
            nativeEvent: native,
            defaultPrevented: false,
            preventDefault: function () { this.defaultPrevented = true; native.preventDefault(); },
            stopPropagation: function () { stopped = true; native.stopPropagation(); },
            persist: function () {}
          };
          // anchors with href="#" inside the demo should not jump the page
          if (type === 'click' && native.target.closest && native.target.closest('a[href="#"]')) native.preventDefault();
          if (type === 'submit') native.preventDefault();
          try {
            var res = fn(ev);
            if (res && typeof res.catch === 'function') res.catch(function (err) { console.error(err); });
          } catch (err) { console.error(err); }
        }
      }
      node = node.parentNode;
    }
  };

  // dead links (href="#") should not scroll to top anywhere in the board
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href="#"]') : null;
    if (a && document.getElementById('dc-root-wrap') && document.getElementById('dc-root-wrap').contains(a)) e.preventDefault();
  });

  function boot() {
    var tpl = document.getElementById('dc-tpl');
    var logic = document.getElementById('dc-logic');
    var root = document.getElementById('dc-root');
    if (!tpl || !logic || !root) return;
    var props = {};
    try {
      var decl = JSON.parse(logic.getAttribute('data-props') || '{}');
      Object.keys(decl).forEach(function (k) {
        if (k.charAt(0) === '$') return;
        if (decl[k] && Object.prototype.hasOwnProperty.call(decl[k], 'default')) props[k] = decl[k]['default'];
      });
    } catch (e) { /* no props */ }
    var host = new Host(root, tpl.textContent, logic.textContent, props);
    window.__dcHost = host;
    host.render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
