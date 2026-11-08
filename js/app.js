(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  var inputEl = $('input');
  var outputEl = $('output');
  var tagEl = $('mode-tag');

  // Sentence case: first letter of each sentence uppercase, rest lowercase.
  // Treat ".", "!", "?" followed by space/end as sentence boundaries, and the very start.
  function toSentenceCase(text) {
    return text.toLowerCase().replace(/(^|[\u002e\u0021\u003f][\s\u2026]+|\.\.\.\s*|[\r\n]+)([a-z])/g, function (m) {
      return m.toUpperCase();
    });
  }

  // Title case: first letter of each word uppercase, rest lowercase.
  function toTitleCase(text) {
    return text.toLowerCase().replace(/(^|[\s'"\u201c\u2018\u2019\u201d(\[])([a-z])/g, function (m) {
      return m.toUpperCase();
    });
  }

  function tidy(text) {
    // Collapse runs of horizontal spaces (keep tabs/newlines), then trim.
    return text.replace(/[ \t\u00a0]+/g, ' ').trim();
  }

  function convert(mode, text) {
    var t = tidy(text || '');
    switch (mode) {
      case 'upper': return t.toUpperCase();
      case 'lower': return t.toLowerCase();
      case 'title': return toTitleCase(t);
      case 'sentence': return toSentenceCase(t);
      default: return t;
    }
  }

  function render() {
    var mode = (document.querySelector('input[name="mode"]:checked') || {}).value || 'upper';
    var raw = inputEl.value || '';
    var out = convert(mode, raw);
    outputEl.textContent = out;
    tagEl.textContent = {
      upper: 'UPPERCASE', lower: 'lowercase', title: 'Title Case', sentence: 'Sentence case'
    }[mode];

    $('t-chars').textContent = out.length;
    $('t-nospace').textContent = out.replace(/[ \t\n\r\u00a0]/g, '').length;
    var words = out.trim() ? out.trim().split(/\s+/).filter(function (w) { return w; }).length : 0;
    $('t-words').textContent = words;
    $('t-lines').textContent = out ? out.split('\n').length : 0;
  }

  inputEl.addEventListener('input', render);
  Array.prototype.forEach.call(document.querySelectorAll('.mode-grid input'), function (r) {
    r.addEventListener('change', function () { if (r.checked) render(); });
  });

  $('clear-btn').addEventListener('click', function () {
    inputEl.value = '';
    outputEl.textContent = '';
    render();
    inputEl.focus();
  });

  $('swap-btn').addEventListener('click', function () {
    inputEl.value = outputEl.textContent;
    render();
  });

  var copyBtn = $('copy-btn');
  copyBtn.addEventListener('click', function () {
    var txt = outputEl.textContent;
    if (!txt) return;
    function ok() {
      copyBtn.textContent = 'Copied';
      copyBtn.classList.add('done');
      setTimeout(function () { copyBtn.textContent = 'Copy'; copyBtn.classList.remove('done'); }, 1400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(ok, function () { fallback(txt, ok); });
    } else { fallback(txt, ok); }
  });
  function fallback(txt, cb) {
    var ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); cb(); } catch (e) {}
    document.body.removeChild(ta);
  }

  var themeBtn = $('theme-toggle');
  var savedTheme = (function () { try { return localStorage.getItem('theme'); } catch (e) { return null; } })();
  if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
  themeBtn.addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', cur);
    try { localStorage.setItem('theme', cur); } catch (e) {}
  });
  var navMenu = $('nav-menu');
  var yr = $('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
/* nav variant: dropdown-2bar */
(function(){var b=document.getElementById('cn-tog'),d=document.getElementById('cn-drop');if(!b||!d)return;function setOpen(x){d.classList[x?'add':'remove']('cn-on');b.setAttribute('aria-expanded',String(x));}b.addEventListener('click',function(e){e.stopPropagation();setOpen(!d.classList.contains('cn-on'));});d.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false);});document.addEventListener('click',function(e){if(d.classList.contains('cn-on')&&!d.contains(e.target)&&!b.contains(e.target))setOpen(false);});document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});})();

/* nav variant: overlay-unify-close */
(function(){var p=document.getElementById('cn-drop');if(!p)return;if(p.parentNode!==document.body)document.body.appendChild(p);p.addEventListener('click',function(e){if(e.target===p)p.classList.remove('cn-on');});})();