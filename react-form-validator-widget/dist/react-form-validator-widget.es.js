import { jsxs as x, jsx as g } from "react/jsx-runtime";
import { useState as y, useCallback as V } from "react";
const B = {
  required: (e = "This field is required") => ({
    validator: (r) => r != null && r !== "",
    message: e
  }),
  email: (e = "Invalid email address") => ({
    validator: (r) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r),
    message: e
  }),
  minLength: (e, r) => ({
    validator: (t) => t ? t.length >= e : !1,
    message: r || `Minimum length is ${e} characters`
  }),
  maxLength: (e, r) => ({
    validator: (t) => t ? t.length <= e : !0,
    message: r || `Maximum length is ${e} characters`
  }),
  pattern: (e, r = "Invalid format") => ({
    validator: (t) => e.test(t),
    message: r
  })
};
function C(e, r) {
  for (const t of r)
    if (!t.validator(e))
      return t.message;
  return null;
}
function w(e, r) {
  let t = null;
  return function(...l) {
    t !== null && clearTimeout(t), t = setTimeout(() => {
      e.apply(this, l);
    }, r);
  };
}
function L(e, r) {
  let t = !1;
  return function(...l) {
    t || (e.apply(this, l), t = !0, setTimeout(() => {
      t = !1;
    }, r));
  };
}
Object.myFromEntries || Object.defineProperty(Object, "myFromEntries", {
  value: function(e) {
    if (!e || typeof e[Symbol.iterator] != "function")
      throw new TypeError("Object.myFromEntries requires an iterable");
    const r = {};
    for (const [t, l] of e)
      r[t] = l;
    return r;
  },
  writable: !0,
  configurable: !0,
  enumerable: !1
});
function k(e) {
  return typeof structuredClone == "function" ? structuredClone(e) : JSON.parse(JSON.stringify(e));
}
function I({ schema: e, onSubmit: r, debounceMs: t = 300 }) {
  const l = Object.keys(e).reduce((n, s) => (n[s] = e[s].initialValue ?? "", n), {}), [m, f] = y(k(l)), [$, d] = y({}), [S, b] = y({}), [F, h] = y(!1), u = V((n, s) => {
    var i;
    const c = ((i = e[n]) == null ? void 0 : i.rules) || [], o = C(s, c);
    d((E) => {
      const O = { ...E };
      return o ? O[n] = o : delete O[n], O;
    });
  }, [e]), p = V(
    w((n, s) => {
      u(n, s);
    }, t),
    [u, t]
  ), v = (n) => {
    const { name: s, value: c, type: o } = n.target;
    let i = c;
    o === "checkbox" && n.target instanceof HTMLInputElement && (i = n.target.checked), f((E) => ({ ...E, [s]: i })), p(s, i);
  }, N = (n) => {
    const { name: s, value: c } = n.target;
    b((o) => ({ ...o, [s]: !0 })), u(s, c);
  }, T = () => {
    let n = !0;
    const s = {};
    for (const o in e) {
      const i = C(m[o], e[o].rules || []);
      i && (s[o] = i, n = !1);
    }
    d(s);
    const c = Object.keys(e).reduce((o, i) => (o[i] = !0, o), {});
    return b(c), n;
  }, j = async (n) => {
    if (n.preventDefault(), T()) {
      h(!0);
      try {
        await r(m);
      } finally {
        h(!1);
      }
    }
  }, a = V(() => {
    f(k(l)), d({}), b({}), h(!1);
  }, [l]);
  return {
    values: m,
    errors: $,
    touched: S,
    isSubmitting: F,
    handleChange: v,
    handleBlur: N,
    handleSubmit: j,
    resetForm: a,
    setValues: f
  };
}
function D({
  schema: e,
  fields: r,
  onSubmit: t,
  debounceMs: l,
  submitButtonText: m = "Submit",
  formClassName: f = "",
  fieldClassName: $ = "",
  labelClassName: d = "",
  inputClassName: S = "",
  errorClassName: b = "",
  buttonClassName: F = ""
}) {
  const {
    values: h,
    errors: u,
    touched: p,
    isSubmitting: v,
    handleChange: N,
    handleBlur: T,
    handleSubmit: j
  } = I({ schema: e, onSubmit: t, debounceMs: l });
  return /* @__PURE__ */ x("form", { className: `rfv-form-container ${f}`, onSubmit: j, noValidate: !0, children: [
    r.map((a) => /* @__PURE__ */ x("div", { className: `rfv-field-group ${$} ${a.className || ""}`, children: [
      /* @__PURE__ */ g("label", { htmlFor: a.name, className: `rfv-label ${d}`, children: a.label }),
      /* @__PURE__ */ g(
        "input",
        {
          id: a.name,
          name: a.name,
          type: a.type || "text",
          placeholder: a.placeholder,
          value: h[a.name] || "",
          onChange: N,
          onBlur: T,
          className: `rfv-input ${S} ${p[a.name] && u[a.name] ? "rfv-error" : ""}`
        }
      ),
      /* @__PURE__ */ g(
        "div",
        {
          className: `rfv-error-message ${b} ${p[a.name] && u[a.name] ? "rfv-visible" : ""}`,
          children: p[a.name] && u[a.name]
        }
      )
    ] }, a.name)),
    /* @__PURE__ */ g(
      "button",
      {
        type: "submit",
        disabled: v,
        className: `rfv-submit-btn ${F}`,
        children: v ? "Processing..." : m
      }
    )
  ] });
}
export {
  D as FormValidator,
  B as Validators,
  w as debounce,
  k as deepClone,
  L as throttle,
  I as useForm,
  C as validateField
};
