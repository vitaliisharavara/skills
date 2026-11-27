/*!
 * forms-kit v2.3.1 — dependency-free form components
 * MIT © forms-kit contributors
 */
(function (global) {
  'use strict';

  var VERSION = '2.3.1';

  /* ---------- field builders ---------- */

  function textField(o)     { return field('text', o); }
  function emailField(o)    { return field('email', o); }
  function numberField(o)   { return field('number', o); }
  function dateField(o)     { return field('date', o); }
  function selectField(o)    { return field('select', o); }
  function textareaField(o) { return field('textarea', o); }

  function field(type, o) {
    o = o || {};
    if (!o.name) throw new Error('forms-kit: "name" is required');
    return {
      type: type, name: o.name, label: o.label || o.name,
      placeholder: o.placeholder || '', options: o.options || [],
      required: !!o.required, min: o.min, max: o.max, hint: o.hint || ''
    };
  }

  /* ---------- styles ---------- */

  var CSS = [
    '.fk{font:15px/1.45 var(--font);color:#1a1a1a}',
    '.fk-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 18px}',
    '.fk-field{display:flex;flex-direction:column;gap:6px}',
    '.fk-field.wide{grid-column:1/-1}',
    '.fk label{font-weight:600;font-size:13.5px;letter-spacing:.01em;color:#0a193d}',
    '.fk input,.fk select,.fk textarea{padding:10px 12px;border:1px solid #d4d4d4;border-radius:8px;font:inherit;background:#fff}',
    '.fk input:focus,.fk select:focus,.fk textarea:focus{outline:2px solid #e7161a;outline-offset:1px;border-color:#e7161a}',
    '.fk textarea{min-height:96px;resize:vertical}',
    '.fk .fk-hint{color:#696969;font-size:12.5px}',
    '.fk .fk-err{color:#910d10;font-size:12.5px;display:none}',
    '.fk .fk-invalid input,.fk .fk-invalid textarea,.fk .fk-invalid select{border-color:#e7161a}',
    '.fk .fk-invalid .fk-err{display:block}',
    '.fk .fk-btn{grid-column:1/-1;justify-self:start;background:#e7161a;color:#fff;border:0;border-radius:8px;padding:11px 22px;font:600 15px var(--font);cursor:pointer}',
    '.fk .fk-btn:hover{background:#bf1215}',
    '.fk-comment{white-space:pre-line;background:#f5f5f5;border:1px solid #e0e0e0;border-radius:8px;padding:12px 14px}'
  ].join('\n');

  function ensureStyles() {
    if (document.getElementById('fk-style')) return;
    var s = document.createElement('style');
    s.id = 'fk-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ---------- mount ---------- */

  function mount(root, fields) {
    ensureStyles();
    root.classList.add('fk');
    var grid = document.createElement('div');
    grid.className = 'fk-grid';
    fields.forEach(function (f) { grid.appendChild(renderField(f)); });
    var btn = document.createElement('button');
    btn.type = 'submit';
    btn.className = 'fk-btn';
    btn.textContent = 'Submit';
    grid.appendChild(btn);
    root.appendChild(grid);

    function getEl(name) { return root.querySelector('[name="' + name + '"]'); }
    function values() {
      var out = {};
      fields.forEach(function (f) {
        var el = getEl(f.name);
        if (el) out[f.name] = el.value;
      });
      return out;
    }
    function validate() {
      var ok = true;
      fields.forEach(function (f) {
        var wrap = root.querySelector('[data-fk="' + f.name + '"]');
        var el = getEl(f.name);
        var bad = (f.required && !el.value.trim()) ||
                  (f.type === 'email' && el.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));
        wrap.classList.toggle('fk-invalid', !!bad);
        if (bad) ok = false;
      });
      return ok;
    }
    return { values: values, validate: validate, field: getEl };
  }

  function renderField(f) {
    var wrap = document.createElement('div');
    wrap.className = 'fk-field' + (f.type === 'textarea' ? ' wide' : '');
    wrap.setAttribute('data-fk', f.name);
    var label = document.createElement('label');
    label.textContent = f.label + (f.required ? ' *' : '');
    label.setAttribute('for', 'fk-' + f.name);
    wrap.appendChild(label);

    var el;
    if (f.type === 'select') {
      el = document.createElement('select');
      f.options.forEach(function (o) {
        var op = document.createElement('option');
        op.value = o.value;
        op.textContent = o.label;
        el.appendChild(op);
      });
    } else if (f.type === 'textarea') {
      el = document.createElement('textarea');
    } else {
      el = document.createElement('input');
      el.type = f.type;
    }
    el.id = 'fk-' + f.name;
    el.name = f.name;
    el.placeholder = f.placeholder || '';
    if (f.min != null) el.min = f.min;
    if (f.max != null) el.max = f.max;
    wrap.appendChild(el);

    if (f.hint) {
      var h = document.createElement('div');
      h.className = 'fk-hint';
      h.textContent = f.hint;
      wrap.appendChild(h);
    }
    var err = document.createElement('div');
    err.className = 'fk-err';
    err.textContent = f.type === 'email' ? 'Enter a valid email address' : 'This field is required';
    wrap.appendChild(err);
    return wrap;
  }

  /* ---------- safe comment rendering ---------- */

  // Renders user-submitted text as TEXT, never as HTML.
  function renderComment(el, value) {
    if (typeof el === 'string') el = document.querySelector(el);
    el.className = 'fk-comment';
    el.textContent = value == null ? '' : String(value);
    return el;
  }

  global.FormsKit = {
    version: VERSION,
    mount: mount,
    renderComment: renderComment,
    textField: textField,
    emailField: emailField,
    numberField: numberField,
    dateField: dateField,
    selectField: selectField,
    textareaField: textareaField
  };
})(window);
