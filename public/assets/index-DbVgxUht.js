var oc = (e) => {
  throw TypeError(e);
};
var Js = (e, t, n) => t.has(e) || oc("Cannot " + n);
var P = (e, t, n) => (
    Js(e, t, "read from private field"), n ? n.call(e) : t.get(e)
  ),
  X = (e, t, n) =>
    t.has(e)
      ? oc("Cannot add the same private member more than once")
      : t instanceof WeakSet
      ? t.add(e)
      : t.set(e, n),
  W = (e, t, n, r) => (
    Js(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n
  ),
  ke = (e, t, n) => (Js(e, t, "access private method"), n);
var ri = (e, t, n, r) => ({
  set _(o) {
    W(e, t, o, n);
  },
  get _() {
    return P(e, t, r);
  },
});
function r0(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const o in r)
        if (o !== "default" && !(o in e)) {
          const i = Object.getOwnPropertyDescriptor(r, o);
          i &&
            Object.defineProperty(
              e,
              o,
              i.get ? i : { enumerable: !0, get: () => r[o] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) r(o);
  new MutationObserver((o) => {
    for (const i of o)
      if (i.type === "childList")
        for (const s of i.addedNodes)
          s.tagName === "LINK" && s.rel === "modulepreload" && r(s);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(o) {
    const i = {};
    return (
      o.integrity && (i.integrity = o.integrity),
      o.referrerPolicy && (i.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : o.crossOrigin === "anonymous"
        ? (i.credentials = "omit")
        : (i.credentials = "same-origin"),
      i
    );
  }
  function r(o) {
    if (o.ep) return;
    o.ep = !0;
    const i = n(o);
    fetch(o.href, i);
  }
})();
function nf(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var rf = { exports: {} },
  ws = {},
  of = { exports: {} },
  Y = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Qo = Symbol.for("react.element"),
  o0 = Symbol.for("react.portal"),
  i0 = Symbol.for("react.fragment"),
  s0 = Symbol.for("react.strict_mode"),
  l0 = Symbol.for("react.profiler"),
  a0 = Symbol.for("react.provider"),
  u0 = Symbol.for("react.context"),
  c0 = Symbol.for("react.forward_ref"),
  d0 = Symbol.for("react.suspense"),
  f0 = Symbol.for("react.memo"),
  p0 = Symbol.for("react.lazy"),
  ic = Symbol.iterator;
function h0(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (ic && e[ic]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var sf = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  lf = Object.assign,
  af = {};
function Hr(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = af),
    (this.updater = n || sf);
}
Hr.prototype.isReactComponent = {};
Hr.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
Hr.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function uf() {}
uf.prototype = Hr.prototype;
function Ba(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = af),
    (this.updater = n || sf);
}
var Va = (Ba.prototype = new uf());
Va.constructor = Ba;
lf(Va, Hr.prototype);
Va.isPureReactComponent = !0;
var sc = Array.isArray,
  cf = Object.prototype.hasOwnProperty,
  Wa = { current: null },
  df = { key: !0, ref: !0, __self: !0, __source: !0 };
function ff(e, t, n) {
  var r,
    o = {},
    i = null,
    s = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (s = t.ref),
    t.key !== void 0 && (i = "" + t.key),
    t))
      cf.call(t, r) && !df.hasOwnProperty(r) && (o[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) o.children = n;
  else if (1 < l) {
    for (var a = Array(l), u = 0; u < l; u++) a[u] = arguments[u + 2];
    o.children = a;
  }
  if (e && e.defaultProps)
    for (r in ((l = e.defaultProps), l)) o[r] === void 0 && (o[r] = l[r]);
  return {
    $$typeof: Qo,
    type: e,
    key: i,
    ref: s,
    props: o,
    _owner: Wa.current,
  };
}
function m0(e, t) {
  return {
    $$typeof: Qo,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function Ha(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Qo;
}
function g0(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var lc = /\/+/g;
function el(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? g0("" + e.key)
    : t.toString(36);
}
function Ni(e, t, n, r, o) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var s = !1;
  if (e === null) s = !0;
  else
    switch (i) {
      case "string":
      case "number":
        s = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Qo:
          case o0:
            s = !0;
        }
    }
  if (s)
    return (
      (s = e),
      (o = o(s)),
      (e = r === "" ? "." + el(s, 0) : r),
      sc(o)
        ? ((n = ""),
          e != null && (n = e.replace(lc, "$&/") + "/"),
          Ni(o, t, n, "", function (u) {
            return u;
          }))
        : o != null &&
          (Ha(o) &&
            (o = m0(
              o,
              n +
                (!o.key || (s && s.key === o.key)
                  ? ""
                  : ("" + o.key).replace(lc, "$&/") + "/") +
                e
            )),
          t.push(o)),
      1
    );
  if (((s = 0), (r = r === "" ? "." : r + ":"), sc(e)))
    for (var l = 0; l < e.length; l++) {
      i = e[l];
      var a = r + el(i, l);
      s += Ni(i, t, n, a, o);
    }
  else if (((a = h0(e)), typeof a == "function"))
    for (e = a.call(e), l = 0; !(i = e.next()).done; )
      (i = i.value), (a = r + el(i, l++)), (s += Ni(i, t, n, a, o));
  else if (i === "object")
    throw (
      ((t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead."
      ))
    );
  return s;
}
function oi(e, t, n) {
  if (e == null) return e;
  var r = [],
    o = 0;
  return (
    Ni(e, r, "", "", function (i) {
      return t.call(n, i, o++);
    }),
    r
  );
}
function v0(e) {
  if (e._status === -1) {
    var t = e._result;
    (t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Le = { current: null },
  Pi = { transition: null },
  y0 = {
    ReactCurrentDispatcher: Le,
    ReactCurrentBatchConfig: Pi,
    ReactCurrentOwner: Wa,
  };
function pf() {
  throw Error("act(...) is not supported in production builds of React.");
}
Y.Children = {
  map: oi,
  forEach: function (e, t, n) {
    oi(
      e,
      function () {
        t.apply(this, arguments);
      },
      n
    );
  },
  count: function (e) {
    var t = 0;
    return (
      oi(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      oi(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!Ha(e))
      throw Error(
        "React.Children.only expected to receive a single React element child."
      );
    return e;
  },
};
Y.Component = Hr;
Y.Fragment = i0;
Y.Profiler = l0;
Y.PureComponent = Ba;
Y.StrictMode = s0;
Y.Suspense = d0;
Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = y0;
Y.act = pf;
Y.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        "."
    );
  var r = lf({}, e.props),
    o = e.key,
    i = e.ref,
    s = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((i = t.ref), (s = Wa.current)),
      t.key !== void 0 && (o = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var l = e.type.defaultProps;
    for (a in t)
      cf.call(t, a) &&
        !df.hasOwnProperty(a) &&
        (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var u = 0; u < a; u++) l[u] = arguments[u + 2];
    r.children = l;
  }
  return { $$typeof: Qo, type: e.type, key: o, ref: i, props: r, _owner: s };
};
Y.createContext = function (e) {
  return (
    (e = {
      $$typeof: u0,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: a0, _context: e }),
    (e.Consumer = e)
  );
};
Y.createElement = ff;
Y.createFactory = function (e) {
  var t = ff.bind(null, e);
  return (t.type = e), t;
};
Y.createRef = function () {
  return { current: null };
};
Y.forwardRef = function (e) {
  return { $$typeof: c0, render: e };
};
Y.isValidElement = Ha;
Y.lazy = function (e) {
  return { $$typeof: p0, _payload: { _status: -1, _result: e }, _init: v0 };
};
Y.memo = function (e, t) {
  return { $$typeof: f0, type: e, compare: t === void 0 ? null : t };
};
Y.startTransition = function (e) {
  var t = Pi.transition;
  Pi.transition = {};
  try {
    e();
  } finally {
    Pi.transition = t;
  }
};
Y.unstable_act = pf;
Y.useCallback = function (e, t) {
  return Le.current.useCallback(e, t);
};
Y.useContext = function (e) {
  return Le.current.useContext(e);
};
Y.useDebugValue = function () {};
Y.useDeferredValue = function (e) {
  return Le.current.useDeferredValue(e);
};
Y.useEffect = function (e, t) {
  return Le.current.useEffect(e, t);
};
Y.useId = function () {
  return Le.current.useId();
};
Y.useImperativeHandle = function (e, t, n) {
  return Le.current.useImperativeHandle(e, t, n);
};
Y.useInsertionEffect = function (e, t) {
  return Le.current.useInsertionEffect(e, t);
};
Y.useLayoutEffect = function (e, t) {
  return Le.current.useLayoutEffect(e, t);
};
Y.useMemo = function (e, t) {
  return Le.current.useMemo(e, t);
};
Y.useReducer = function (e, t, n) {
  return Le.current.useReducer(e, t, n);
};
Y.useRef = function (e) {
  return Le.current.useRef(e);
};
Y.useState = function (e) {
  return Le.current.useState(e);
};
Y.useSyncExternalStore = function (e, t, n) {
  return Le.current.useSyncExternalStore(e, t, n);
};
Y.useTransition = function () {
  return Le.current.useTransition();
};
Y.version = "18.3.1";
of.exports = Y;
var w = of.exports;
const O = nf(w),
  x0 = r0({ __proto__: null, default: O }, [w]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var w0 = w,
  b0 = Symbol.for("react.element"),
  S0 = Symbol.for("react.fragment"),
  E0 = Object.prototype.hasOwnProperty,
  C0 = w0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  k0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function hf(e, t, n) {
  var r,
    o = {},
    i = null,
    s = null;
  n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
  for (r in t) E0.call(t, r) && !k0.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) o[r] === void 0 && (o[r] = t[r]);
  return {
    $$typeof: b0,
    type: e,
    key: i,
    ref: s,
    props: o,
    _owner: C0.current,
  };
}
ws.Fragment = S0;
ws.jsx = hf;
ws.jsxs = hf;
rf.exports = ws;
var d = rf.exports,
  mf = { exports: {} },
  Je = {},
  gf = { exports: {} },
  vf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(C, R) {
    var z = C.length;
    C.push(R);
    e: for (; 0 < z; ) {
      var L = (z - 1) >>> 1,
        F = C[L];
      if (0 < o(F, R)) (C[L] = R), (C[z] = F), (z = L);
      else break e;
    }
  }
  function n(C) {
    return C.length === 0 ? null : C[0];
  }
  function r(C) {
    if (C.length === 0) return null;
    var R = C[0],
      z = C.pop();
    if (z !== R) {
      C[0] = z;
      e: for (var L = 0, F = C.length, G = F >>> 1; L < G; ) {
        var le = 2 * (L + 1) - 1,
          We = C[le],
          Z = le + 1,
          at = C[Z];
        if (0 > o(We, z))
          Z < F && 0 > o(at, We)
            ? ((C[L] = at), (C[Z] = z), (L = Z))
            : ((C[L] = We), (C[le] = z), (L = le));
        else if (Z < F && 0 > o(at, z)) (C[L] = at), (C[Z] = z), (L = Z);
        else break e;
      }
    }
    return R;
  }
  function o(C, R) {
    var z = C.sortIndex - R.sortIndex;
    return z !== 0 ? z : C.id - R.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function () {
      return i.now();
    };
  } else {
    var s = Date,
      l = s.now();
    e.unstable_now = function () {
      return s.now() - l;
    };
  }
  var a = [],
    u = [],
    f = 1,
    p = null,
    c = 3,
    y = !1,
    x = !1,
    v = !1,
    b = typeof setTimeout == "function" ? setTimeout : null,
    m = typeof clearTimeout == "function" ? clearTimeout : null,
    h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function g(C) {
    for (var R = n(u); R !== null; ) {
      if (R.callback === null) r(u);
      else if (R.startTime <= C)
        r(u), (R.sortIndex = R.expirationTime), t(a, R);
      else break;
      R = n(u);
    }
  }
  function S(C) {
    if (((v = !1), g(C), !x))
      if (n(a) !== null) (x = !0), U(E);
      else {
        var R = n(u);
        R !== null && K(S, R.startTime - C);
      }
  }
  function E(C, R) {
    (x = !1), v && ((v = !1), m(T), (T = -1)), (y = !0);
    var z = c;
    try {
      for (
        g(R), p = n(a);
        p !== null && (!(p.expirationTime > R) || (C && !$()));

      ) {
        var L = p.callback;
        if (typeof L == "function") {
          (p.callback = null), (c = p.priorityLevel);
          var F = L(p.expirationTime <= R);
          (R = e.unstable_now()),
            typeof F == "function" ? (p.callback = F) : p === n(a) && r(a),
            g(R);
        } else r(a);
        p = n(a);
      }
      if (p !== null) var G = !0;
      else {
        var le = n(u);
        le !== null && K(S, le.startTime - R), (G = !1);
      }
      return G;
    } finally {
      (p = null), (c = z), (y = !1);
    }
  }
  var k = !1,
    N = null,
    T = -1,
    I = 5,
    _ = -1;
  function $() {
    return !(e.unstable_now() - _ < I);
  }
  function D() {
    if (N !== null) {
      var C = e.unstable_now();
      _ = C;
      var R = !0;
      try {
        R = N(!0, C);
      } finally {
        R ? H() : ((k = !1), (N = null));
      }
    } else k = !1;
  }
  var H;
  if (typeof h == "function")
    H = function () {
      h(D);
    };
  else if (typeof MessageChannel < "u") {
    var A = new MessageChannel(),
      Q = A.port2;
    (A.port1.onmessage = D),
      (H = function () {
        Q.postMessage(null);
      });
  } else
    H = function () {
      b(D, 0);
    };
  function U(C) {
    (N = C), k || ((k = !0), H());
  }
  function K(C, R) {
    T = b(function () {
      C(e.unstable_now());
    }, R);
  }
  (e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (C) {
      C.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      x || y || ((x = !0), U(E));
    }),
    (e.unstable_forceFrameRate = function (C) {
      0 > C || 125 < C
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
          )
        : (I = 0 < C ? Math.floor(1e3 / C) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return c;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(a);
    }),
    (e.unstable_next = function (C) {
      switch (c) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = c;
      }
      var z = c;
      c = R;
      try {
        return C();
      } finally {
        c = z;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (C, R) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var z = c;
      c = C;
      try {
        return R();
      } finally {
        c = z;
      }
    }),
    (e.unstable_scheduleCallback = function (C, R, z) {
      var L = e.unstable_now();
      switch (
        (typeof z == "object" && z !== null
          ? ((z = z.delay), (z = typeof z == "number" && 0 < z ? L + z : L))
          : (z = L),
        C)
      ) {
        case 1:
          var F = -1;
          break;
        case 2:
          F = 250;
          break;
        case 5:
          F = 1073741823;
          break;
        case 4:
          F = 1e4;
          break;
        default:
          F = 5e3;
      }
      return (
        (F = z + F),
        (C = {
          id: f++,
          callback: R,
          priorityLevel: C,
          startTime: z,
          expirationTime: F,
          sortIndex: -1,
        }),
        z > L
          ? ((C.sortIndex = z),
            t(u, C),
            n(a) === null &&
              C === n(u) &&
              (v ? (m(T), (T = -1)) : (v = !0), K(S, z - L)))
          : ((C.sortIndex = F), t(a, C), x || y || ((x = !0), U(E))),
        C
      );
    }),
    (e.unstable_shouldYield = $),
    (e.unstable_wrapCallback = function (C) {
      var R = c;
      return function () {
        var z = c;
        c = R;
        try {
          return C.apply(this, arguments);
        } finally {
          c = z;
        }
      };
    });
})(vf);
gf.exports = vf;
var N0 = gf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var P0 = w,
  Ze = N0;
function j(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var yf = new Set(),
  Eo = {};
function Zn(e, t) {
  Ir(e, t), Ir(e + "Capture", t);
}
function Ir(e, t) {
  for (Eo[e] = t, e = 0; e < t.length; e++) yf.add(t[e]);
}
var Ut = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Al = Object.prototype.hasOwnProperty,
  T0 =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  ac = {},
  uc = {};
function j0(e) {
  return Al.call(uc, e)
    ? !0
    : Al.call(ac, e)
    ? !1
    : T0.test(e)
    ? (uc[e] = !0)
    : ((ac[e] = !0), !1);
}
function R0(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
        ? !n.acceptsBooleans
        : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function O0(e, t, n, r) {
  if (t === null || typeof t > "u" || R0(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function Ie(e, t, n, r, o, i, s) {
  (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = o),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = i),
    (this.removeEmptyString = s);
}
var Ce = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    Ce[e] = new Ie(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  Ce[t] = new Ie(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  Ce[e] = new Ie(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  Ce[e] = new Ie(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    Ce[e] = new Ie(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  Ce[e] = new Ie(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  Ce[e] = new Ie(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  Ce[e] = new Ie(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  Ce[e] = new Ie(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Qa = /[\-:]([a-z])/g;
function Ka(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Qa, Ka);
    Ce[t] = new Ie(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Qa, Ka);
    Ce[t] = new Ie(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Qa, Ka);
  Ce[t] = new Ie(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  Ce[e] = new Ie(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Ce.xlinkHref = new Ie(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1
);
["src", "href", "action", "formAction"].forEach(function (e) {
  Ce[e] = new Ie(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Ya(e, t, n, r) {
  var o = Ce.hasOwnProperty(t) ? Ce[t] : null;
  (o !== null
    ? o.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (O0(t, n, o, r) && (n = null),
    r || o === null
      ? j0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : o.mustUseProperty
      ? (e[o.propertyName] = n === null ? (o.type === 3 ? !1 : "") : n)
      : ((t = o.attributeName),
        (r = o.attributeNamespace),
        n === null
          ? e.removeAttribute(t)
          : ((o = o.type),
            (n = o === 3 || (o === 4 && n === !0) ? "" : "" + n),
            r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Kt = P0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  ii = Symbol.for("react.element"),
  sr = Symbol.for("react.portal"),
  lr = Symbol.for("react.fragment"),
  Ga = Symbol.for("react.strict_mode"),
  Ml = Symbol.for("react.profiler"),
  xf = Symbol.for("react.provider"),
  wf = Symbol.for("react.context"),
  qa = Symbol.for("react.forward_ref"),
  Ll = Symbol.for("react.suspense"),
  Il = Symbol.for("react.suspense_list"),
  Xa = Symbol.for("react.memo"),
  rn = Symbol.for("react.lazy"),
  bf = Symbol.for("react.offscreen"),
  cc = Symbol.iterator;
function Zr(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (cc && e[cc]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var ce = Object.assign,
  tl;
function ao(e) {
  if (tl === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      tl = (t && t[1]) || "";
    }
  return (
    `
` +
    tl +
    e
  );
}
var nl = !1;
function rl(e, t) {
  if (!e || nl) return "";
  nl = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          r = u;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (
        var o = u.stack.split(`
`),
          i = r.stack.split(`
`),
          s = o.length - 1,
          l = i.length - 1;
        1 <= s && 0 <= l && o[s] !== i[l];

      )
        l--;
      for (; 1 <= s && 0 <= l; s--, l--)
        if (o[s] !== i[l]) {
          if (s !== 1 || l !== 1)
            do
              if ((s--, l--, 0 > l || o[s] !== i[l])) {
                var a =
                  `
` + o[s].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    a.includes("<anonymous>") &&
                    (a = a.replace("<anonymous>", e.displayName)),
                  a
                );
              }
            while (1 <= s && 0 <= l);
          break;
        }
    }
  } finally {
    (nl = !1), (Error.prepareStackTrace = n);
  }
  return (e = e ? e.displayName || e.name : "") ? ao(e) : "";
}
function _0(e) {
  switch (e.tag) {
    case 5:
      return ao(e.type);
    case 16:
      return ao("Lazy");
    case 13:
      return ao("Suspense");
    case 19:
      return ao("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (e = rl(e.type, !1)), e;
    case 11:
      return (e = rl(e.type.render, !1)), e;
    case 1:
      return (e = rl(e.type, !0)), e;
    default:
      return "";
  }
}
function Dl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case lr:
      return "Fragment";
    case sr:
      return "Portal";
    case Ml:
      return "Profiler";
    case Ga:
      return "StrictMode";
    case Ll:
      return "Suspense";
    case Il:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case wf:
        return (e.displayName || "Context") + ".Consumer";
      case xf:
        return (e._context.displayName || "Context") + ".Provider";
      case qa:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Xa:
        return (
          (t = e.displayName || null), t !== null ? t : Dl(e.type) || "Memo"
        );
      case rn:
        (t = e._payload), (e = e._init);
        try {
          return Dl(e(t));
        } catch {}
    }
  return null;
}
function A0(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Dl(t);
    case 8:
      return t === Ga ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Cn(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Sf(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function M0(e) {
  var t = Sf(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var o = n.get,
      i = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return o.call(this);
        },
        set: function (s) {
          (r = "" + s), i.call(this, s);
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (s) {
          r = "" + s;
        },
        stopTracking: function () {
          (e._valueTracker = null), delete e[t];
        },
      }
    );
  }
}
function si(e) {
  e._valueTracker || (e._valueTracker = M0(e));
}
function Ef(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = Sf(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function Ui(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function zl(e, t) {
  var n = t.checked;
  return ce({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function dc(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  (n = Cn(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    });
}
function Cf(e, t) {
  (t = t.checked), t != null && Ya(e, "checked", t, !1);
}
function Fl(e, t) {
  Cf(e, t);
  var n = Cn(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value")
    ? $l(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && $l(e, t.type, Cn(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked);
}
function fc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    (t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t);
  }
  (n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n);
}
function $l(e, t, n) {
  (t !== "number" || Ui(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var uo = Array.isArray;
function yr(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++)
      (o = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== o && (e[n].selected = o),
        o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Cn(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        (e[o].selected = !0), r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function Ul(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(j(91));
  return ce({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function pc(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(j(92));
      if (uo(n)) {
        if (1 < n.length) throw Error(j(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), (n = t);
  }
  e._wrapperState = { initialValue: Cn(n) };
}
function kf(e, t) {
  var n = Cn(t.value),
    r = Cn(t.defaultValue);
  n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r);
}
function hc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Nf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Bl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Nf(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
    ? "http://www.w3.org/1999/xhtml"
    : e;
}
var li,
  Pf = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, o) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, o);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        li = li || document.createElement("div"),
          li.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = li.firstChild;
        e.firstChild;

      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function Co(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var po = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  L0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(po).forEach(function (e) {
  L0.forEach(function (t) {
    (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (po[t] = po[e]);
  });
});
function Tf(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (po.hasOwnProperty(e) && po[e])
    ? ("" + t).trim()
    : t + "px";
}
function jf(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        o = Tf(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : (e[n] = o);
    }
}
var I0 = ce(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  }
);
function Vl(e, t) {
  if (t) {
    if (I0[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(j(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(j(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(j(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(j(62));
  }
}
function Wl(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Hl = null;
function Za(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Ql = null,
  xr = null,
  wr = null;
function mc(e) {
  if ((e = Go(e))) {
    if (typeof Ql != "function") throw Error(j(280));
    var t = e.stateNode;
    t && ((t = ks(t)), Ql(e.stateNode, e.type, t));
  }
}
function Rf(e) {
  xr ? (wr ? wr.push(e) : (wr = [e])) : (xr = e);
}
function Of() {
  if (xr) {
    var e = xr,
      t = wr;
    if (((wr = xr = null), mc(e), t)) for (e = 0; e < t.length; e++) mc(t[e]);
  }
}
function _f(e, t) {
  return e(t);
}
function Af() {}
var ol = !1;
function Mf(e, t, n) {
  if (ol) return e(t, n);
  ol = !0;
  try {
    return _f(e, t, n);
  } finally {
    (ol = !1), (xr !== null || wr !== null) && (Af(), Of());
  }
}
function ko(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ks(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r);
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(j(231, t, typeof n));
  return n;
}
var Kl = !1;
if (Ut)
  try {
    var Jr = {};
    Object.defineProperty(Jr, "passive", {
      get: function () {
        Kl = !0;
      },
    }),
      window.addEventListener("test", Jr, Jr),
      window.removeEventListener("test", Jr, Jr);
  } catch {
    Kl = !1;
  }
function D0(e, t, n, r, o, i, s, l, a) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (f) {
    this.onError(f);
  }
}
var ho = !1,
  Bi = null,
  Vi = !1,
  Yl = null,
  z0 = {
    onError: function (e) {
      (ho = !0), (Bi = e);
    },
  };
function F0(e, t, n, r, o, i, s, l, a) {
  (ho = !1), (Bi = null), D0.apply(z0, arguments);
}
function $0(e, t, n, r, o, i, s, l, a) {
  if ((F0.apply(this, arguments), ho)) {
    if (ho) {
      var u = Bi;
      (ho = !1), (Bi = null);
    } else throw Error(j(198));
    Vi || ((Vi = !0), (Yl = u));
  }
}
function Jn(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Lf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function gc(e) {
  if (Jn(e) !== e) throw Error(j(188));
}
function U0(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Jn(e)), t === null)) throw Error(j(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var o = n.return;
    if (o === null) break;
    var i = o.alternate;
    if (i === null) {
      if (((r = o.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (o.child === i.child) {
      for (i = o.child; i; ) {
        if (i === n) return gc(o), e;
        if (i === r) return gc(o), t;
        i = i.sibling;
      }
      throw Error(j(188));
    }
    if (n.return !== r.return) (n = o), (r = i);
    else {
      for (var s = !1, l = o.child; l; ) {
        if (l === n) {
          (s = !0), (n = o), (r = i);
          break;
        }
        if (l === r) {
          (s = !0), (r = o), (n = i);
          break;
        }
        l = l.sibling;
      }
      if (!s) {
        for (l = i.child; l; ) {
          if (l === n) {
            (s = !0), (n = i), (r = o);
            break;
          }
          if (l === r) {
            (s = !0), (r = i), (n = o);
            break;
          }
          l = l.sibling;
        }
        if (!s) throw Error(j(189));
      }
    }
    if (n.alternate !== r) throw Error(j(190));
  }
  if (n.tag !== 3) throw Error(j(188));
  return n.stateNode.current === n ? e : t;
}
function If(e) {
  return (e = U0(e)), e !== null ? Df(e) : null;
}
function Df(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Df(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var zf = Ze.unstable_scheduleCallback,
  vc = Ze.unstable_cancelCallback,
  B0 = Ze.unstable_shouldYield,
  V0 = Ze.unstable_requestPaint,
  pe = Ze.unstable_now,
  W0 = Ze.unstable_getCurrentPriorityLevel,
  Ja = Ze.unstable_ImmediatePriority,
  Ff = Ze.unstable_UserBlockingPriority,
  Wi = Ze.unstable_NormalPriority,
  H0 = Ze.unstable_LowPriority,
  $f = Ze.unstable_IdlePriority,
  bs = null,
  jt = null;
function Q0(e) {
  if (jt && typeof jt.onCommitFiberRoot == "function")
    try {
      jt.onCommitFiberRoot(bs, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var mt = Math.clz32 ? Math.clz32 : G0,
  K0 = Math.log,
  Y0 = Math.LN2;
function G0(e) {
  return (e >>>= 0), e === 0 ? 32 : (31 - ((K0(e) / Y0) | 0)) | 0;
}
var ai = 64,
  ui = 4194304;
function co(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Hi(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    o = e.suspendedLanes,
    i = e.pingedLanes,
    s = n & 268435455;
  if (s !== 0) {
    var l = s & ~o;
    l !== 0 ? (r = co(l)) : ((i &= s), i !== 0 && (r = co(i)));
  } else (s = n & ~o), s !== 0 ? (r = co(s)) : i !== 0 && (r = co(i));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & o) &&
    ((o = r & -r), (i = t & -t), o >= i || (o === 16 && (i & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      (n = 31 - mt(t)), (o = 1 << n), (r |= e[n]), (t &= ~o);
  return r;
}
function q0(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function X0(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      o = e.expirationTimes,
      i = e.pendingLanes;
    0 < i;

  ) {
    var s = 31 - mt(i),
      l = 1 << s,
      a = o[s];
    a === -1
      ? (!(l & n) || l & r) && (o[s] = q0(l, t))
      : a <= t && (e.expiredLanes |= l),
      (i &= ~l);
  }
}
function Gl(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function Uf() {
  var e = ai;
  return (ai <<= 1), !(ai & 4194240) && (ai = 64), e;
}
function il(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Ko(e, t, n) {
  (e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - mt(t)),
    (e[t] = n);
}
function Z0(e, t) {
  var n = e.pendingLanes & ~t;
  (e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements);
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - mt(n),
      i = 1 << o;
    (t[o] = 0), (r[o] = -1), (e[o] = -1), (n &= ~i);
  }
}
function eu(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - mt(n),
      o = 1 << r;
    (o & t) | (e[r] & t) && (e[r] |= t), (n &= ~o);
  }
}
var J = 0;
function Bf(e) {
  return (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1;
}
var Vf,
  tu,
  Wf,
  Hf,
  Qf,
  ql = !1,
  ci = [],
  gn = null,
  vn = null,
  yn = null,
  No = new Map(),
  Po = new Map(),
  sn = [],
  J0 =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " "
    );
function yc(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      gn = null;
      break;
    case "dragenter":
    case "dragleave":
      vn = null;
      break;
    case "mouseover":
    case "mouseout":
      yn = null;
      break;
    case "pointerover":
    case "pointerout":
      No.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Po.delete(t.pointerId);
  }
}
function eo(e, t, n, r, o, i) {
  return e === null || e.nativeEvent !== i
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [o],
      }),
      t !== null && ((t = Go(t)), t !== null && tu(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      o !== null && t.indexOf(o) === -1 && t.push(o),
      e);
}
function eg(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return (gn = eo(gn, e, t, n, r, o)), !0;
    case "dragenter":
      return (vn = eo(vn, e, t, n, r, o)), !0;
    case "mouseover":
      return (yn = eo(yn, e, t, n, r, o)), !0;
    case "pointerover":
      var i = o.pointerId;
      return No.set(i, eo(No.get(i) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return (
        (i = o.pointerId), Po.set(i, eo(Po.get(i) || null, e, t, n, r, o)), !0
      );
  }
  return !1;
}
function Kf(e) {
  var t = In(e.target);
  if (t !== null) {
    var n = Jn(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = Lf(n)), t !== null)) {
          (e.blockedOn = t),
            Qf(e.priority, function () {
              Wf(n);
            });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Ti(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Xl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      (Hl = r), n.target.dispatchEvent(r), (Hl = null);
    } else return (t = Go(n)), t !== null && tu(t), (e.blockedOn = n), !1;
    t.shift();
  }
  return !0;
}
function xc(e, t, n) {
  Ti(e) && n.delete(t);
}
function tg() {
  (ql = !1),
    gn !== null && Ti(gn) && (gn = null),
    vn !== null && Ti(vn) && (vn = null),
    yn !== null && Ti(yn) && (yn = null),
    No.forEach(xc),
    Po.forEach(xc);
}
function to(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    ql ||
      ((ql = !0),
      Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority, tg)));
}
function To(e) {
  function t(o) {
    return to(o, e);
  }
  if (0 < ci.length) {
    to(ci[0], e);
    for (var n = 1; n < ci.length; n++) {
      var r = ci[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    gn !== null && to(gn, e),
      vn !== null && to(vn, e),
      yn !== null && to(yn, e),
      No.forEach(t),
      Po.forEach(t),
      n = 0;
    n < sn.length;
    n++
  )
    (r = sn[n]), r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < sn.length && ((n = sn[0]), n.blockedOn === null); )
    Kf(n), n.blockedOn === null && sn.shift();
}
var br = Kt.ReactCurrentBatchConfig,
  Qi = !0;
function ng(e, t, n, r) {
  var o = J,
    i = br.transition;
  br.transition = null;
  try {
    (J = 1), nu(e, t, n, r);
  } finally {
    (J = o), (br.transition = i);
  }
}
function rg(e, t, n, r) {
  var o = J,
    i = br.transition;
  br.transition = null;
  try {
    (J = 4), nu(e, t, n, r);
  } finally {
    (J = o), (br.transition = i);
  }
}
function nu(e, t, n, r) {
  if (Qi) {
    var o = Xl(e, t, n, r);
    if (o === null) ml(e, t, r, Ki, n), yc(e, r);
    else if (eg(o, e, t, n, r)) r.stopPropagation();
    else if ((yc(e, r), t & 4 && -1 < J0.indexOf(e))) {
      for (; o !== null; ) {
        var i = Go(o);
        if (
          (i !== null && Vf(i),
          (i = Xl(e, t, n, r)),
          i === null && ml(e, t, r, Ki, n),
          i === o)
        )
          break;
        o = i;
      }
      o !== null && r.stopPropagation();
    } else ml(e, t, r, null, n);
  }
}
var Ki = null;
function Xl(e, t, n, r) {
  if (((Ki = null), (e = Za(r)), (e = In(e)), e !== null))
    if (((t = Jn(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = Lf(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return (Ki = e), null;
}
function Yf(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (W0()) {
        case Ja:
          return 1;
        case Ff:
          return 4;
        case Wi:
        case H0:
          return 16;
        case $f:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var pn = null,
  ru = null,
  ji = null;
function Gf() {
  if (ji) return ji;
  var e,
    t = ru,
    n = t.length,
    r,
    o = "value" in pn ? pn.value : pn.textContent,
    i = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++);
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === o[i - r]; r++);
  return (ji = o.slice(e, 1 < r ? 1 - r : void 0));
}
function Ri(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function di() {
  return !0;
}
function wc() {
  return !1;
}
function et(e) {
  function t(n, r, o, i, s) {
    (this._reactName = n),
      (this._targetInst = o),
      (this.type = r),
      (this.nativeEvent = i),
      (this.target = s),
      (this.currentTarget = null);
    for (var l in e)
      e.hasOwnProperty(l) && ((n = e[l]), (this[l] = n ? n(i) : i[l]));
    return (
      (this.isDefaultPrevented = (
        i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
      )
        ? di
        : wc),
      (this.isPropagationStopped = wc),
      this
    );
  }
  return (
    ce(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = di));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = di));
      },
      persist: function () {},
      isPersistent: di,
    }),
    t
  );
}
var Qr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  ou = et(Qr),
  Yo = ce({}, Qr, { view: 0, detail: 0 }),
  og = et(Yo),
  sl,
  ll,
  no,
  Ss = ce({}, Yo, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: iu,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== no &&
            (no && e.type === "mousemove"
              ? ((sl = e.screenX - no.screenX), (ll = e.screenY - no.screenY))
              : (ll = sl = 0),
            (no = e)),
          sl);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : ll;
    },
  }),
  bc = et(Ss),
  ig = ce({}, Ss, { dataTransfer: 0 }),
  sg = et(ig),
  lg = ce({}, Yo, { relatedTarget: 0 }),
  al = et(lg),
  ag = ce({}, Qr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  ug = et(ag),
  cg = ce({}, Qr, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  dg = et(cg),
  fg = ce({}, Qr, { data: 0 }),
  Sc = et(fg),
  pg = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  hg = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  mg = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function gg(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = mg[e]) ? !!t[e] : !1;
}
function iu() {
  return gg;
}
var vg = ce({}, Yo, {
    key: function (e) {
      if (e.key) {
        var t = pg[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = Ri(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
        ? hg[e.keyCode] || "Unidentified"
        : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: iu,
    charCode: function (e) {
      return e.type === "keypress" ? Ri(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? Ri(e)
        : e.type === "keydown" || e.type === "keyup"
        ? e.keyCode
        : 0;
    },
  }),
  yg = et(vg),
  xg = ce({}, Ss, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  Ec = et(xg),
  wg = ce({}, Yo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: iu,
  }),
  bg = et(wg),
  Sg = ce({}, Qr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Eg = et(Sg),
  Cg = ce({}, Ss, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
        ? -e.wheelDeltaY
        : "wheelDelta" in e
        ? -e.wheelDelta
        : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  kg = et(Cg),
  Ng = [9, 13, 27, 32],
  su = Ut && "CompositionEvent" in window,
  mo = null;
Ut && "documentMode" in document && (mo = document.documentMode);
var Pg = Ut && "TextEvent" in window && !mo,
  qf = Ut && (!su || (mo && 8 < mo && 11 >= mo)),
  Cc = " ",
  kc = !1;
function Xf(e, t) {
  switch (e) {
    case "keyup":
      return Ng.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Zf(e) {
  return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
}
var ar = !1;
function Tg(e, t) {
  switch (e) {
    case "compositionend":
      return Zf(t);
    case "keypress":
      return t.which !== 32 ? null : ((kc = !0), Cc);
    case "textInput":
      return (e = t.data), e === Cc && kc ? null : e;
    default:
      return null;
  }
}
function jg(e, t) {
  if (ar)
    return e === "compositionend" || (!su && Xf(e, t))
      ? ((e = Gf()), (ji = ru = pn = null), (ar = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return qf && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Rg = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function Nc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Rg[e.type] : t === "textarea";
}
function Jf(e, t, n, r) {
  Rf(r),
    (t = Yi(t, "onChange")),
    0 < t.length &&
      ((n = new ou("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t }));
}
var go = null,
  jo = null;
function Og(e) {
  cp(e, 0);
}
function Es(e) {
  var t = dr(e);
  if (Ef(t)) return e;
}
function _g(e, t) {
  if (e === "change") return t;
}
var ep = !1;
if (Ut) {
  var ul;
  if (Ut) {
    var cl = "oninput" in document;
    if (!cl) {
      var Pc = document.createElement("div");
      Pc.setAttribute("oninput", "return;"),
        (cl = typeof Pc.oninput == "function");
    }
    ul = cl;
  } else ul = !1;
  ep = ul && (!document.documentMode || 9 < document.documentMode);
}
function Tc() {
  go && (go.detachEvent("onpropertychange", tp), (jo = go = null));
}
function tp(e) {
  if (e.propertyName === "value" && Es(jo)) {
    var t = [];
    Jf(t, jo, e, Za(e)), Mf(Og, t);
  }
}
function Ag(e, t, n) {
  e === "focusin"
    ? (Tc(), (go = t), (jo = n), go.attachEvent("onpropertychange", tp))
    : e === "focusout" && Tc();
}
function Mg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Es(jo);
}
function Lg(e, t) {
  if (e === "click") return Es(t);
}
function Ig(e, t) {
  if (e === "input" || e === "change") return Es(t);
}
function Dg(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var vt = typeof Object.is == "function" ? Object.is : Dg;
function Ro(e, t) {
  if (vt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!Al.call(t, o) || !vt(e[o], t[o])) return !1;
  }
  return !0;
}
function jc(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Rc(e, t) {
  var n = jc(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = jc(n);
  }
}
function np(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
      ? !1
      : t && t.nodeType === 3
      ? np(e, t.parentNode)
      : "contains" in e
      ? e.contains(t)
      : e.compareDocumentPosition
      ? !!(e.compareDocumentPosition(t) & 16)
      : !1
    : !1;
}
function rp() {
  for (var e = window, t = Ui(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Ui(e.document);
  }
  return t;
}
function lu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function zg(e) {
  var t = rp(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    np(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && lu(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        (n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var o = n.textContent.length,
          i = Math.min(r.start, o);
        (r = r.end === void 0 ? i : Math.min(r.end, o)),
          !e.extend && i > r && ((o = r), (r = i), (i = o)),
          (o = Rc(n, i));
        var s = Rc(n, r);
        o &&
          s &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== o.node ||
            e.anchorOffset !== o.offset ||
            e.focusNode !== s.node ||
            e.focusOffset !== s.offset) &&
          ((t = t.createRange()),
          t.setStart(o.node, o.offset),
          e.removeAllRanges(),
          i > r
            ? (e.addRange(t), e.extend(s.node, s.offset))
            : (t.setEnd(s.node, s.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      (e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top);
  }
}
var Fg = Ut && "documentMode" in document && 11 >= document.documentMode,
  ur = null,
  Zl = null,
  vo = null,
  Jl = !1;
function Oc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Jl ||
    ur == null ||
    ur !== Ui(r) ||
    ((r = ur),
    "selectionStart" in r && lu(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (vo && Ro(vo, r)) ||
      ((vo = r),
      (r = Yi(Zl, "onSelect")),
      0 < r.length &&
        ((t = new ou("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = ur))));
}
function fi(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var cr = {
    animationend: fi("Animation", "AnimationEnd"),
    animationiteration: fi("Animation", "AnimationIteration"),
    animationstart: fi("Animation", "AnimationStart"),
    transitionend: fi("Transition", "TransitionEnd"),
  },
  dl = {},
  op = {};
Ut &&
  ((op = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete cr.animationend.animation,
    delete cr.animationiteration.animation,
    delete cr.animationstart.animation),
  "TransitionEvent" in window || delete cr.transitionend.transition);
function Cs(e) {
  if (dl[e]) return dl[e];
  if (!cr[e]) return e;
  var t = cr[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in op) return (dl[e] = t[n]);
  return e;
}
var ip = Cs("animationend"),
  sp = Cs("animationiteration"),
  lp = Cs("animationstart"),
  ap = Cs("transitionend"),
  up = new Map(),
  _c =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
function Rn(e, t) {
  up.set(e, t), Zn(t, [e]);
}
for (var fl = 0; fl < _c.length; fl++) {
  var pl = _c[fl],
    $g = pl.toLowerCase(),
    Ug = pl[0].toUpperCase() + pl.slice(1);
  Rn($g, "on" + Ug);
}
Rn(ip, "onAnimationEnd");
Rn(sp, "onAnimationIteration");
Rn(lp, "onAnimationStart");
Rn("dblclick", "onDoubleClick");
Rn("focusin", "onFocus");
Rn("focusout", "onBlur");
Rn(ap, "onTransitionEnd");
Ir("onMouseEnter", ["mouseout", "mouseover"]);
Ir("onMouseLeave", ["mouseout", "mouseover"]);
Ir("onPointerEnter", ["pointerout", "pointerover"]);
Ir("onPointerLeave", ["pointerout", "pointerover"]);
Zn(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(" ")
);
Zn(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " "
  )
);
Zn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Zn(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" ")
);
Zn(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" ")
);
Zn(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
);
var fo =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ),
  Bg = new Set("cancel close invalid load scroll toggle".split(" ").concat(fo));
function Ac(e, t, n) {
  var r = e.type || "unknown-event";
  (e.currentTarget = n), $0(r, t, void 0, e), (e.currentTarget = null);
}
function cp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      o = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t)
        for (var s = r.length - 1; 0 <= s; s--) {
          var l = r[s],
            a = l.instance,
            u = l.currentTarget;
          if (((l = l.listener), a !== i && o.isPropagationStopped())) break e;
          Ac(o, l, u), (i = a);
        }
      else
        for (s = 0; s < r.length; s++) {
          if (
            ((l = r[s]),
            (a = l.instance),
            (u = l.currentTarget),
            (l = l.listener),
            a !== i && o.isPropagationStopped())
          )
            break e;
          Ac(o, l, u), (i = a);
        }
    }
  }
  if (Vi) throw ((e = Yl), (Vi = !1), (Yl = null), e);
}
function oe(e, t) {
  var n = t[oa];
  n === void 0 && (n = t[oa] = new Set());
  var r = e + "__bubble";
  n.has(r) || (dp(t, e, 2, !1), n.add(r));
}
function hl(e, t, n) {
  var r = 0;
  t && (r |= 4), dp(n, e, r, t);
}
var pi = "_reactListening" + Math.random().toString(36).slice(2);
function Oo(e) {
  if (!e[pi]) {
    (e[pi] = !0),
      yf.forEach(function (n) {
        n !== "selectionchange" && (Bg.has(n) || hl(n, !1, e), hl(n, !0, e));
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[pi] || ((t[pi] = !0), hl("selectionchange", !1, t));
  }
}
function dp(e, t, n, r) {
  switch (Yf(t)) {
    case 1:
      var o = ng;
      break;
    case 4:
      o = rg;
      break;
    default:
      o = nu;
  }
  (n = o.bind(null, t, n, e)),
    (o = void 0),
    !Kl ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (o = !0),
    r
      ? o !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: o })
        : e.addEventListener(t, n, !0)
      : o !== void 0
      ? e.addEventListener(t, n, { passive: o })
      : e.addEventListener(t, n, !1);
}
function ml(e, t, n, r, o) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var s = r.tag;
      if (s === 3 || s === 4) {
        var l = r.stateNode.containerInfo;
        if (l === o || (l.nodeType === 8 && l.parentNode === o)) break;
        if (s === 4)
          for (s = r.return; s !== null; ) {
            var a = s.tag;
            if (
              (a === 3 || a === 4) &&
              ((a = s.stateNode.containerInfo),
              a === o || (a.nodeType === 8 && a.parentNode === o))
            )
              return;
            s = s.return;
          }
        for (; l !== null; ) {
          if (((s = In(l)), s === null)) return;
          if (((a = s.tag), a === 5 || a === 6)) {
            r = i = s;
            continue e;
          }
          l = l.parentNode;
        }
      }
      r = r.return;
    }
  Mf(function () {
    var u = i,
      f = Za(n),
      p = [];
    e: {
      var c = up.get(e);
      if (c !== void 0) {
        var y = ou,
          x = e;
        switch (e) {
          case "keypress":
            if (Ri(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = yg;
            break;
          case "focusin":
            (x = "focus"), (y = al);
            break;
          case "focusout":
            (x = "blur"), (y = al);
            break;
          case "beforeblur":
          case "afterblur":
            y = al;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            y = bc;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = sg;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = bg;
            break;
          case ip:
          case sp:
          case lp:
            y = ug;
            break;
          case ap:
            y = Eg;
            break;
          case "scroll":
            y = og;
            break;
          case "wheel":
            y = kg;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = dg;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Ec;
        }
        var v = (t & 4) !== 0,
          b = !v && e === "scroll",
          m = v ? (c !== null ? c + "Capture" : null) : c;
        v = [];
        for (var h = u, g; h !== null; ) {
          g = h;
          var S = g.stateNode;
          if (
            (g.tag === 5 &&
              S !== null &&
              ((g = S),
              m !== null && ((S = ko(h, m)), S != null && v.push(_o(h, S, g)))),
            b)
          )
            break;
          h = h.return;
        }
        0 < v.length &&
          ((c = new y(c, x, null, n, f)), p.push({ event: c, listeners: v }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((c = e === "mouseover" || e === "pointerover"),
          (y = e === "mouseout" || e === "pointerout"),
          c &&
            n !== Hl &&
            (x = n.relatedTarget || n.fromElement) &&
            (In(x) || x[Bt]))
        )
          break e;
        if (
          (y || c) &&
          ((c =
            f.window === f
              ? f
              : (c = f.ownerDocument)
              ? c.defaultView || c.parentWindow
              : window),
          y
            ? ((x = n.relatedTarget || n.toElement),
              (y = u),
              (x = x ? In(x) : null),
              x !== null &&
                ((b = Jn(x)), x !== b || (x.tag !== 5 && x.tag !== 6)) &&
                (x = null))
            : ((y = null), (x = u)),
          y !== x)
        ) {
          if (
            ((v = bc),
            (S = "onMouseLeave"),
            (m = "onMouseEnter"),
            (h = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((v = Ec),
              (S = "onPointerLeave"),
              (m = "onPointerEnter"),
              (h = "pointer")),
            (b = y == null ? c : dr(y)),
            (g = x == null ? c : dr(x)),
            (c = new v(S, h + "leave", y, n, f)),
            (c.target = b),
            (c.relatedTarget = g),
            (S = null),
            In(f) === u &&
              ((v = new v(m, h + "enter", x, n, f)),
              (v.target = g),
              (v.relatedTarget = b),
              (S = v)),
            (b = S),
            y && x)
          )
            t: {
              for (v = y, m = x, h = 0, g = v; g; g = ir(g)) h++;
              for (g = 0, S = m; S; S = ir(S)) g++;
              for (; 0 < h - g; ) (v = ir(v)), h--;
              for (; 0 < g - h; ) (m = ir(m)), g--;
              for (; h--; ) {
                if (v === m || (m !== null && v === m.alternate)) break t;
                (v = ir(v)), (m = ir(m));
              }
              v = null;
            }
          else v = null;
          y !== null && Mc(p, c, y, v, !1),
            x !== null && b !== null && Mc(p, b, x, v, !0);
        }
      }
      e: {
        if (
          ((c = u ? dr(u) : window),
          (y = c.nodeName && c.nodeName.toLowerCase()),
          y === "select" || (y === "input" && c.type === "file"))
        )
          var E = _g;
        else if (Nc(c))
          if (ep) E = Ig;
          else {
            E = Mg;
            var k = Ag;
          }
        else
          (y = c.nodeName) &&
            y.toLowerCase() === "input" &&
            (c.type === "checkbox" || c.type === "radio") &&
            (E = Lg);
        if (E && (E = E(e, u))) {
          Jf(p, E, n, f);
          break e;
        }
        k && k(e, c, u),
          e === "focusout" &&
            (k = c._wrapperState) &&
            k.controlled &&
            c.type === "number" &&
            $l(c, "number", c.value);
      }
      switch (((k = u ? dr(u) : window), e)) {
        case "focusin":
          (Nc(k) || k.contentEditable === "true") &&
            ((ur = k), (Zl = u), (vo = null));
          break;
        case "focusout":
          vo = Zl = ur = null;
          break;
        case "mousedown":
          Jl = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (Jl = !1), Oc(p, n, f);
          break;
        case "selectionchange":
          if (Fg) break;
        case "keydown":
        case "keyup":
          Oc(p, n, f);
      }
      var N;
      if (su)
        e: {
          switch (e) {
            case "compositionstart":
              var T = "onCompositionStart";
              break e;
            case "compositionend":
              T = "onCompositionEnd";
              break e;
            case "compositionupdate":
              T = "onCompositionUpdate";
              break e;
          }
          T = void 0;
        }
      else
        ar
          ? Xf(e, n) && (T = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (T = "onCompositionStart");
      T &&
        (qf &&
          n.locale !== "ko" &&
          (ar || T !== "onCompositionStart"
            ? T === "onCompositionEnd" && ar && (N = Gf())
            : ((pn = f),
              (ru = "value" in pn ? pn.value : pn.textContent),
              (ar = !0))),
        (k = Yi(u, T)),
        0 < k.length &&
          ((T = new Sc(T, e, null, n, f)),
          p.push({ event: T, listeners: k }),
          N ? (T.data = N) : ((N = Zf(n)), N !== null && (T.data = N)))),
        (N = Pg ? Tg(e, n) : jg(e, n)) &&
          ((u = Yi(u, "onBeforeInput")),
          0 < u.length &&
            ((f = new Sc("onBeforeInput", "beforeinput", null, n, f)),
            p.push({ event: f, listeners: u }),
            (f.data = N)));
    }
    cp(p, t);
  });
}
function _o(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Yi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e,
      i = o.stateNode;
    o.tag === 5 &&
      i !== null &&
      ((o = i),
      (i = ko(e, n)),
      i != null && r.unshift(_o(e, i, o)),
      (i = ko(e, t)),
      i != null && r.push(_o(e, i, o))),
      (e = e.return);
  }
  return r;
}
function ir(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Mc(e, t, n, r, o) {
  for (var i = t._reactName, s = []; n !== null && n !== r; ) {
    var l = n,
      a = l.alternate,
      u = l.stateNode;
    if (a !== null && a === r) break;
    l.tag === 5 &&
      u !== null &&
      ((l = u),
      o
        ? ((a = ko(n, i)), a != null && s.unshift(_o(n, a, l)))
        : o || ((a = ko(n, i)), a != null && s.push(_o(n, a, l)))),
      (n = n.return);
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var Vg = /\r\n?/g,
  Wg = /\u0000|\uFFFD/g;
function Lc(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      Vg,
      `
`
    )
    .replace(Wg, "");
}
function hi(e, t, n) {
  if (((t = Lc(t)), Lc(e) !== t && n)) throw Error(j(425));
}
function Gi() {}
var ea = null,
  ta = null;
function na(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var ra = typeof setTimeout == "function" ? setTimeout : void 0,
  Hg = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Ic = typeof Promise == "function" ? Promise : void 0,
  Qg =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Ic < "u"
      ? function (e) {
          return Ic.resolve(null).then(e).catch(Kg);
        }
      : ra;
function Kg(e) {
  setTimeout(function () {
    throw e;
  });
}
function gl(e, t) {
  var n = t,
    r = 0;
  do {
    var o = n.nextSibling;
    if ((e.removeChild(n), o && o.nodeType === 8))
      if (((n = o.data), n === "/$")) {
        if (r === 0) {
          e.removeChild(o), To(t);
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = o;
  } while (n);
  To(t);
}
function xn(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Dc(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Kr = Math.random().toString(36).slice(2),
  Tt = "__reactFiber$" + Kr,
  Ao = "__reactProps$" + Kr,
  Bt = "__reactContainer$" + Kr,
  oa = "__reactEvents$" + Kr,
  Yg = "__reactListeners$" + Kr,
  Gg = "__reactHandles$" + Kr;
function In(e) {
  var t = e[Tt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[Bt] || n[Tt])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = Dc(e); e !== null; ) {
          if ((n = e[Tt])) return n;
          e = Dc(e);
        }
      return t;
    }
    (e = n), (n = e.parentNode);
  }
  return null;
}
function Go(e) {
  return (
    (e = e[Tt] || e[Bt]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function dr(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(j(33));
}
function ks(e) {
  return e[Ao] || null;
}
var ia = [],
  fr = -1;
function On(e) {
  return { current: e };
}
function ie(e) {
  0 > fr || ((e.current = ia[fr]), (ia[fr] = null), fr--);
}
function te(e, t) {
  fr++, (ia[fr] = e.current), (e.current = t);
}
var kn = {},
  Re = On(kn),
  Fe = On(!1),
  Hn = kn;
function Dr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return kn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var o = {},
    i;
  for (i in n) o[i] = t[i];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = o)),
    o
  );
}
function $e(e) {
  return (e = e.childContextTypes), e != null;
}
function qi() {
  ie(Fe), ie(Re);
}
function zc(e, t, n) {
  if (Re.current !== kn) throw Error(j(168));
  te(Re, t), te(Fe, n);
}
function fp(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(j(108, A0(e) || "Unknown", o));
  return ce({}, n, r);
}
function Xi(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || kn),
    (Hn = Re.current),
    te(Re, e),
    te(Fe, Fe.current),
    !0
  );
}
function Fc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(j(169));
  n
    ? ((e = fp(e, t, Hn)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      ie(Fe),
      ie(Re),
      te(Re, e))
    : ie(Fe),
    te(Fe, n);
}
var Dt = null,
  Ns = !1,
  vl = !1;
function pp(e) {
  Dt === null ? (Dt = [e]) : Dt.push(e);
}
function qg(e) {
  (Ns = !0), pp(e);
}
function _n() {
  if (!vl && Dt !== null) {
    vl = !0;
    var e = 0,
      t = J;
    try {
      var n = Dt;
      for (J = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      (Dt = null), (Ns = !1);
    } catch (o) {
      throw (Dt !== null && (Dt = Dt.slice(e + 1)), zf(Ja, _n), o);
    } finally {
      (J = t), (vl = !1);
    }
  }
  return null;
}
var pr = [],
  hr = 0,
  Zi = null,
  Ji = 0,
  nt = [],
  rt = 0,
  Qn = null,
  zt = 1,
  Ft = "";
function Mn(e, t) {
  (pr[hr++] = Ji), (pr[hr++] = Zi), (Zi = e), (Ji = t);
}
function hp(e, t, n) {
  (nt[rt++] = zt), (nt[rt++] = Ft), (nt[rt++] = Qn), (Qn = e);
  var r = zt;
  e = Ft;
  var o = 32 - mt(r) - 1;
  (r &= ~(1 << o)), (n += 1);
  var i = 32 - mt(t) + o;
  if (30 < i) {
    var s = o - (o % 5);
    (i = (r & ((1 << s) - 1)).toString(32)),
      (r >>= s),
      (o -= s),
      (zt = (1 << (32 - mt(t) + o)) | (n << o) | r),
      (Ft = i + e);
  } else (zt = (1 << i) | (n << o) | r), (Ft = e);
}
function au(e) {
  e.return !== null && (Mn(e, 1), hp(e, 1, 0));
}
function uu(e) {
  for (; e === Zi; )
    (Zi = pr[--hr]), (pr[hr] = null), (Ji = pr[--hr]), (pr[hr] = null);
  for (; e === Qn; )
    (Qn = nt[--rt]),
      (nt[rt] = null),
      (Ft = nt[--rt]),
      (nt[rt] = null),
      (zt = nt[--rt]),
      (nt[rt] = null);
}
var qe = null,
  Ge = null,
  se = !1,
  ht = null;
function mp(e, t) {
  var n = ot(5, null, null, 0);
  (n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
}
function $c(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (qe = e), (Ge = xn(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (qe = e), (Ge = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = Qn !== null ? { id: zt, overflow: Ft } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = ot(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (qe = e),
            (Ge = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function sa(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function la(e) {
  if (se) {
    var t = Ge;
    if (t) {
      var n = t;
      if (!$c(e, t)) {
        if (sa(e)) throw Error(j(418));
        t = xn(n.nextSibling);
        var r = qe;
        t && $c(e, t)
          ? mp(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (se = !1), (qe = e));
      }
    } else {
      if (sa(e)) throw Error(j(418));
      (e.flags = (e.flags & -4097) | 2), (se = !1), (qe = e);
    }
  }
}
function Uc(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  qe = e;
}
function mi(e) {
  if (e !== qe) return !1;
  if (!se) return Uc(e), (se = !0), !1;
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !na(e.type, e.memoizedProps))),
    t && (t = Ge))
  ) {
    if (sa(e)) throw (gp(), Error(j(418)));
    for (; t; ) mp(e, t), (t = xn(t.nextSibling));
  }
  if ((Uc(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(j(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ge = xn(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Ge = null;
    }
  } else Ge = qe ? xn(e.stateNode.nextSibling) : null;
  return !0;
}
function gp() {
  for (var e = Ge; e; ) e = xn(e.nextSibling);
}
function zr() {
  (Ge = qe = null), (se = !1);
}
function cu(e) {
  ht === null ? (ht = [e]) : ht.push(e);
}
var Xg = Kt.ReactCurrentBatchConfig;
function ro(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(j(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(j(147, e));
      var o = r,
        i = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === i
        ? t.ref
        : ((t = function (s) {
            var l = o.refs;
            s === null ? delete l[i] : (l[i] = s);
          }),
          (t._stringRef = i),
          t);
    }
    if (typeof e != "string") throw Error(j(284));
    if (!n._owner) throw Error(j(290, e));
  }
  return e;
}
function gi(e, t) {
  throw (
    ((e = Object.prototype.toString.call(t)),
    Error(
      j(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e
      )
    ))
  );
}
function Bc(e) {
  var t = e._init;
  return t(e._payload);
}
function vp(e) {
  function t(m, h) {
    if (e) {
      var g = m.deletions;
      g === null ? ((m.deletions = [h]), (m.flags |= 16)) : g.push(h);
    }
  }
  function n(m, h) {
    if (!e) return null;
    for (; h !== null; ) t(m, h), (h = h.sibling);
    return null;
  }
  function r(m, h) {
    for (m = new Map(); h !== null; )
      h.key !== null ? m.set(h.key, h) : m.set(h.index, h), (h = h.sibling);
    return m;
  }
  function o(m, h) {
    return (m = En(m, h)), (m.index = 0), (m.sibling = null), m;
  }
  function i(m, h, g) {
    return (
      (m.index = g),
      e
        ? ((g = m.alternate),
          g !== null
            ? ((g = g.index), g < h ? ((m.flags |= 2), h) : g)
            : ((m.flags |= 2), h))
        : ((m.flags |= 1048576), h)
    );
  }
  function s(m) {
    return e && m.alternate === null && (m.flags |= 2), m;
  }
  function l(m, h, g, S) {
    return h === null || h.tag !== 6
      ? ((h = Cl(g, m.mode, S)), (h.return = m), h)
      : ((h = o(h, g)), (h.return = m), h);
  }
  function a(m, h, g, S) {
    var E = g.type;
    return E === lr
      ? f(m, h, g.props.children, S, g.key)
      : h !== null &&
        (h.elementType === E ||
          (typeof E == "object" &&
            E !== null &&
            E.$$typeof === rn &&
            Bc(E) === h.type))
      ? ((S = o(h, g.props)), (S.ref = ro(m, h, g)), (S.return = m), S)
      : ((S = Di(g.type, g.key, g.props, null, m.mode, S)),
        (S.ref = ro(m, h, g)),
        (S.return = m),
        S);
  }
  function u(m, h, g, S) {
    return h === null ||
      h.tag !== 4 ||
      h.stateNode.containerInfo !== g.containerInfo ||
      h.stateNode.implementation !== g.implementation
      ? ((h = kl(g, m.mode, S)), (h.return = m), h)
      : ((h = o(h, g.children || [])), (h.return = m), h);
  }
  function f(m, h, g, S, E) {
    return h === null || h.tag !== 7
      ? ((h = Wn(g, m.mode, S, E)), (h.return = m), h)
      : ((h = o(h, g)), (h.return = m), h);
  }
  function p(m, h, g) {
    if ((typeof h == "string" && h !== "") || typeof h == "number")
      return (h = Cl("" + h, m.mode, g)), (h.return = m), h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case ii:
          return (
            (g = Di(h.type, h.key, h.props, null, m.mode, g)),
            (g.ref = ro(m, null, h)),
            (g.return = m),
            g
          );
        case sr:
          return (h = kl(h, m.mode, g)), (h.return = m), h;
        case rn:
          var S = h._init;
          return p(m, S(h._payload), g);
      }
      if (uo(h) || Zr(h))
        return (h = Wn(h, m.mode, g, null)), (h.return = m), h;
      gi(m, h);
    }
    return null;
  }
  function c(m, h, g, S) {
    var E = h !== null ? h.key : null;
    if ((typeof g == "string" && g !== "") || typeof g == "number")
      return E !== null ? null : l(m, h, "" + g, S);
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case ii:
          return g.key === E ? a(m, h, g, S) : null;
        case sr:
          return g.key === E ? u(m, h, g, S) : null;
        case rn:
          return (E = g._init), c(m, h, E(g._payload), S);
      }
      if (uo(g) || Zr(g)) return E !== null ? null : f(m, h, g, S, null);
      gi(m, g);
    }
    return null;
  }
  function y(m, h, g, S, E) {
    if ((typeof S == "string" && S !== "") || typeof S == "number")
      return (m = m.get(g) || null), l(h, m, "" + S, E);
    if (typeof S == "object" && S !== null) {
      switch (S.$$typeof) {
        case ii:
          return (m = m.get(S.key === null ? g : S.key) || null), a(h, m, S, E);
        case sr:
          return (m = m.get(S.key === null ? g : S.key) || null), u(h, m, S, E);
        case rn:
          var k = S._init;
          return y(m, h, g, k(S._payload), E);
      }
      if (uo(S) || Zr(S)) return (m = m.get(g) || null), f(h, m, S, E, null);
      gi(h, S);
    }
    return null;
  }
  function x(m, h, g, S) {
    for (
      var E = null, k = null, N = h, T = (h = 0), I = null;
      N !== null && T < g.length;
      T++
    ) {
      N.index > T ? ((I = N), (N = null)) : (I = N.sibling);
      var _ = c(m, N, g[T], S);
      if (_ === null) {
        N === null && (N = I);
        break;
      }
      e && N && _.alternate === null && t(m, N),
        (h = i(_, h, T)),
        k === null ? (E = _) : (k.sibling = _),
        (k = _),
        (N = I);
    }
    if (T === g.length) return n(m, N), se && Mn(m, T), E;
    if (N === null) {
      for (; T < g.length; T++)
        (N = p(m, g[T], S)),
          N !== null &&
            ((h = i(N, h, T)), k === null ? (E = N) : (k.sibling = N), (k = N));
      return se && Mn(m, T), E;
    }
    for (N = r(m, N); T < g.length; T++)
      (I = y(N, m, T, g[T], S)),
        I !== null &&
          (e && I.alternate !== null && N.delete(I.key === null ? T : I.key),
          (h = i(I, h, T)),
          k === null ? (E = I) : (k.sibling = I),
          (k = I));
    return (
      e &&
        N.forEach(function ($) {
          return t(m, $);
        }),
      se && Mn(m, T),
      E
    );
  }
  function v(m, h, g, S) {
    var E = Zr(g);
    if (typeof E != "function") throw Error(j(150));
    if (((g = E.call(g)), g == null)) throw Error(j(151));
    for (
      var k = (E = null), N = h, T = (h = 0), I = null, _ = g.next();
      N !== null && !_.done;
      T++, _ = g.next()
    ) {
      N.index > T ? ((I = N), (N = null)) : (I = N.sibling);
      var $ = c(m, N, _.value, S);
      if ($ === null) {
        N === null && (N = I);
        break;
      }
      e && N && $.alternate === null && t(m, N),
        (h = i($, h, T)),
        k === null ? (E = $) : (k.sibling = $),
        (k = $),
        (N = I);
    }
    if (_.done) return n(m, N), se && Mn(m, T), E;
    if (N === null) {
      for (; !_.done; T++, _ = g.next())
        (_ = p(m, _.value, S)),
          _ !== null &&
            ((h = i(_, h, T)), k === null ? (E = _) : (k.sibling = _), (k = _));
      return se && Mn(m, T), E;
    }
    for (N = r(m, N); !_.done; T++, _ = g.next())
      (_ = y(N, m, T, _.value, S)),
        _ !== null &&
          (e && _.alternate !== null && N.delete(_.key === null ? T : _.key),
          (h = i(_, h, T)),
          k === null ? (E = _) : (k.sibling = _),
          (k = _));
    return (
      e &&
        N.forEach(function (D) {
          return t(m, D);
        }),
      se && Mn(m, T),
      E
    );
  }
  function b(m, h, g, S) {
    if (
      (typeof g == "object" &&
        g !== null &&
        g.type === lr &&
        g.key === null &&
        (g = g.props.children),
      typeof g == "object" && g !== null)
    ) {
      switch (g.$$typeof) {
        case ii:
          e: {
            for (var E = g.key, k = h; k !== null; ) {
              if (k.key === E) {
                if (((E = g.type), E === lr)) {
                  if (k.tag === 7) {
                    n(m, k.sibling),
                      (h = o(k, g.props.children)),
                      (h.return = m),
                      (m = h);
                    break e;
                  }
                } else if (
                  k.elementType === E ||
                  (typeof E == "object" &&
                    E !== null &&
                    E.$$typeof === rn &&
                    Bc(E) === k.type)
                ) {
                  n(m, k.sibling),
                    (h = o(k, g.props)),
                    (h.ref = ro(m, k, g)),
                    (h.return = m),
                    (m = h);
                  break e;
                }
                n(m, k);
                break;
              } else t(m, k);
              k = k.sibling;
            }
            g.type === lr
              ? ((h = Wn(g.props.children, m.mode, S, g.key)),
                (h.return = m),
                (m = h))
              : ((S = Di(g.type, g.key, g.props, null, m.mode, S)),
                (S.ref = ro(m, h, g)),
                (S.return = m),
                (m = S));
          }
          return s(m);
        case sr:
          e: {
            for (k = g.key; h !== null; ) {
              if (h.key === k)
                if (
                  h.tag === 4 &&
                  h.stateNode.containerInfo === g.containerInfo &&
                  h.stateNode.implementation === g.implementation
                ) {
                  n(m, h.sibling),
                    (h = o(h, g.children || [])),
                    (h.return = m),
                    (m = h);
                  break e;
                } else {
                  n(m, h);
                  break;
                }
              else t(m, h);
              h = h.sibling;
            }
            (h = kl(g, m.mode, S)), (h.return = m), (m = h);
          }
          return s(m);
        case rn:
          return (k = g._init), b(m, h, k(g._payload), S);
      }
      if (uo(g)) return x(m, h, g, S);
      if (Zr(g)) return v(m, h, g, S);
      gi(m, g);
    }
    return (typeof g == "string" && g !== "") || typeof g == "number"
      ? ((g = "" + g),
        h !== null && h.tag === 6
          ? (n(m, h.sibling), (h = o(h, g)), (h.return = m), (m = h))
          : (n(m, h), (h = Cl(g, m.mode, S)), (h.return = m), (m = h)),
        s(m))
      : n(m, h);
  }
  return b;
}
var Fr = vp(!0),
  yp = vp(!1),
  es = On(null),
  ts = null,
  mr = null,
  du = null;
function fu() {
  du = mr = ts = null;
}
function pu(e) {
  var t = es.current;
  ie(es), (e._currentValue = t);
}
function aa(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function Sr(e, t) {
  (ts = e),
    (du = mr = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (ze = !0), (e.firstContext = null));
}
function st(e) {
  var t = e._currentValue;
  if (du !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), mr === null)) {
      if (ts === null) throw Error(j(308));
      (mr = e), (ts.dependencies = { lanes: 0, firstContext: e });
    } else mr = mr.next = e;
  return t;
}
var Dn = null;
function hu(e) {
  Dn === null ? (Dn = [e]) : Dn.push(e);
}
function xp(e, t, n, r) {
  var o = t.interleaved;
  return (
    o === null ? ((n.next = n), hu(t)) : ((n.next = o.next), (o.next = n)),
    (t.interleaved = n),
    Vt(e, r)
  );
}
function Vt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    (e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return);
  return n.tag === 3 ? n.stateNode : null;
}
var on = !1;
function mu(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function wp(e, t) {
  (e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      });
}
function $t(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function wn(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), q & 2)) {
    var o = r.pending;
    return (
      o === null ? (t.next = t) : ((t.next = o.next), (o.next = t)),
      (r.pending = t),
      Vt(e, n)
    );
  }
  return (
    (o = r.interleaved),
    o === null ? ((t.next = t), hu(r)) : ((t.next = o.next), (o.next = t)),
    (r.interleaved = t),
    Vt(e, n)
  );
}
function Oi(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), eu(e, n);
  }
}
function Vc(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var o = null,
      i = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var s = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        i === null ? (o = i = s) : (i = i.next = s), (n = n.next);
      } while (n !== null);
      i === null ? (o = i = t) : (i = i.next = t);
    } else o = i = t;
    (n = {
      baseState: r.baseState,
      firstBaseUpdate: o,
      lastBaseUpdate: i,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n);
    return;
  }
  (e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t);
}
function ns(e, t, n, r) {
  var o = e.updateQueue;
  on = !1;
  var i = o.firstBaseUpdate,
    s = o.lastBaseUpdate,
    l = o.shared.pending;
  if (l !== null) {
    o.shared.pending = null;
    var a = l,
      u = a.next;
    (a.next = null), s === null ? (i = u) : (s.next = u), (s = a);
    var f = e.alternate;
    f !== null &&
      ((f = f.updateQueue),
      (l = f.lastBaseUpdate),
      l !== s &&
        (l === null ? (f.firstBaseUpdate = u) : (l.next = u),
        (f.lastBaseUpdate = a)));
  }
  if (i !== null) {
    var p = o.baseState;
    (s = 0), (f = u = a = null), (l = i);
    do {
      var c = l.lane,
        y = l.eventTime;
      if ((r & c) === c) {
        f !== null &&
          (f = f.next =
            {
              eventTime: y,
              lane: 0,
              tag: l.tag,
              payload: l.payload,
              callback: l.callback,
              next: null,
            });
        e: {
          var x = e,
            v = l;
          switch (((c = t), (y = n), v.tag)) {
            case 1:
              if (((x = v.payload), typeof x == "function")) {
                p = x.call(y, p, c);
                break e;
              }
              p = x;
              break e;
            case 3:
              x.flags = (x.flags & -65537) | 128;
            case 0:
              if (
                ((x = v.payload),
                (c = typeof x == "function" ? x.call(y, p, c) : x),
                c == null)
              )
                break e;
              p = ce({}, p, c);
              break e;
            case 2:
              on = !0;
          }
        }
        l.callback !== null &&
          l.lane !== 0 &&
          ((e.flags |= 64),
          (c = o.effects),
          c === null ? (o.effects = [l]) : c.push(l));
      } else
        (y = {
          eventTime: y,
          lane: c,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null,
        }),
          f === null ? ((u = f = y), (a = p)) : (f = f.next = y),
          (s |= c);
      if (((l = l.next), l === null)) {
        if (((l = o.shared.pending), l === null)) break;
        (c = l),
          (l = c.next),
          (c.next = null),
          (o.lastBaseUpdate = c),
          (o.shared.pending = null);
      }
    } while (!0);
    if (
      (f === null && (a = p),
      (o.baseState = a),
      (o.firstBaseUpdate = u),
      (o.lastBaseUpdate = f),
      (t = o.shared.interleaved),
      t !== null)
    ) {
      o = t;
      do (s |= o.lane), (o = o.next);
      while (o !== t);
    } else i === null && (o.shared.lanes = 0);
    (Yn |= s), (e.lanes = s), (e.memoizedState = p);
  }
}
function Wc(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        o = r.callback;
      if (o !== null) {
        if (((r.callback = null), (r = n), typeof o != "function"))
          throw Error(j(191, o));
        o.call(r);
      }
    }
}
var qo = {},
  Rt = On(qo),
  Mo = On(qo),
  Lo = On(qo);
function zn(e) {
  if (e === qo) throw Error(j(174));
  return e;
}
function gu(e, t) {
  switch ((te(Lo, t), te(Mo, e), te(Rt, qo), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Bl(null, "");
      break;
    default:
      (e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Bl(t, e));
  }
  ie(Rt), te(Rt, t);
}
function $r() {
  ie(Rt), ie(Mo), ie(Lo);
}
function bp(e) {
  zn(Lo.current);
  var t = zn(Rt.current),
    n = Bl(t, e.type);
  t !== n && (te(Mo, e), te(Rt, n));
}
function vu(e) {
  Mo.current === e && (ie(Rt), ie(Mo));
}
var ae = On(0);
function rs(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      (t.child.return = t), (t = t.child);
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    (t.sibling.return = t.return), (t = t.sibling);
  }
  return null;
}
var yl = [];
function yu() {
  for (var e = 0; e < yl.length; e++)
    yl[e]._workInProgressVersionPrimary = null;
  yl.length = 0;
}
var _i = Kt.ReactCurrentDispatcher,
  xl = Kt.ReactCurrentBatchConfig,
  Kn = 0,
  ue = null,
  me = null,
  ye = null,
  os = !1,
  yo = !1,
  Io = 0,
  Zg = 0;
function Ne() {
  throw Error(j(321));
}
function xu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!vt(e[n], t[n])) return !1;
  return !0;
}
function wu(e, t, n, r, o, i) {
  if (
    ((Kn = i),
    (ue = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (_i.current = e === null || e.memoizedState === null ? nv : rv),
    (e = n(r, o)),
    yo)
  ) {
    i = 0;
    do {
      if (((yo = !1), (Io = 0), 25 <= i)) throw Error(j(301));
      (i += 1),
        (ye = me = null),
        (t.updateQueue = null),
        (_i.current = ov),
        (e = n(r, o));
    } while (yo);
  }
  if (
    ((_i.current = is),
    (t = me !== null && me.next !== null),
    (Kn = 0),
    (ye = me = ue = null),
    (os = !1),
    t)
  )
    throw Error(j(300));
  return e;
}
function bu() {
  var e = Io !== 0;
  return (Io = 0), e;
}
function Ct() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return ye === null ? (ue.memoizedState = ye = e) : (ye = ye.next = e), ye;
}
function lt() {
  if (me === null) {
    var e = ue.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = me.next;
  var t = ye === null ? ue.memoizedState : ye.next;
  if (t !== null) (ye = t), (me = e);
  else {
    if (e === null) throw Error(j(310));
    (me = e),
      (e = {
        memoizedState: me.memoizedState,
        baseState: me.baseState,
        baseQueue: me.baseQueue,
        queue: me.queue,
        next: null,
      }),
      ye === null ? (ue.memoizedState = ye = e) : (ye = ye.next = e);
  }
  return ye;
}
function Do(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function wl(e) {
  var t = lt(),
    n = t.queue;
  if (n === null) throw Error(j(311));
  n.lastRenderedReducer = e;
  var r = me,
    o = r.baseQueue,
    i = n.pending;
  if (i !== null) {
    if (o !== null) {
      var s = o.next;
      (o.next = i.next), (i.next = s);
    }
    (r.baseQueue = o = i), (n.pending = null);
  }
  if (o !== null) {
    (i = o.next), (r = r.baseState);
    var l = (s = null),
      a = null,
      u = i;
    do {
      var f = u.lane;
      if ((Kn & f) === f)
        a !== null &&
          (a = a.next =
            {
              lane: 0,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
          (r = u.hasEagerState ? u.eagerState : e(r, u.action));
      else {
        var p = {
          lane: f,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null,
        };
        a === null ? ((l = a = p), (s = r)) : (a = a.next = p),
          (ue.lanes |= f),
          (Yn |= f);
      }
      u = u.next;
    } while (u !== null && u !== i);
    a === null ? (s = r) : (a.next = l),
      vt(r, t.memoizedState) || (ze = !0),
      (t.memoizedState = r),
      (t.baseState = s),
      (t.baseQueue = a),
      (n.lastRenderedState = r);
  }
  if (((e = n.interleaved), e !== null)) {
    o = e;
    do (i = o.lane), (ue.lanes |= i), (Yn |= i), (o = o.next);
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function bl(e) {
  var t = lt(),
    n = t.queue;
  if (n === null) throw Error(j(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    o = n.pending,
    i = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var s = (o = o.next);
    do (i = e(i, s.action)), (s = s.next);
    while (s !== o);
    vt(i, t.memoizedState) || (ze = !0),
      (t.memoizedState = i),
      t.baseQueue === null && (t.baseState = i),
      (n.lastRenderedState = i);
  }
  return [i, r];
}
function Sp() {}
function Ep(e, t) {
  var n = ue,
    r = lt(),
    o = t(),
    i = !vt(r.memoizedState, o);
  if (
    (i && ((r.memoizedState = o), (ze = !0)),
    (r = r.queue),
    Su(Np.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || (ye !== null && ye.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      zo(9, kp.bind(null, n, r, o, t), void 0, null),
      xe === null)
    )
      throw Error(j(349));
    Kn & 30 || Cp(n, t, o);
  }
  return o;
}
function Cp(e, t, n) {
  (e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = ue.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (ue.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
}
function kp(e, t, n, r) {
  (t.value = n), (t.getSnapshot = r), Pp(t) && Tp(e);
}
function Np(e, t, n) {
  return n(function () {
    Pp(t) && Tp(e);
  });
}
function Pp(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !vt(e, n);
  } catch {
    return !0;
  }
}
function Tp(e) {
  var t = Vt(e, 1);
  t !== null && gt(t, e, 1, -1);
}
function Hc(e) {
  var t = Ct();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Do,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = tv.bind(null, ue, e)),
    [t.memoizedState, e]
  );
}
function zo(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = ue.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (ue.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function jp() {
  return lt().memoizedState;
}
function Ai(e, t, n, r) {
  var o = Ct();
  (ue.flags |= e),
    (o.memoizedState = zo(1 | t, n, void 0, r === void 0 ? null : r));
}
function Ps(e, t, n, r) {
  var o = lt();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (me !== null) {
    var s = me.memoizedState;
    if (((i = s.destroy), r !== null && xu(r, s.deps))) {
      o.memoizedState = zo(t, n, i, r);
      return;
    }
  }
  (ue.flags |= e), (o.memoizedState = zo(1 | t, n, i, r));
}
function Qc(e, t) {
  return Ai(8390656, 8, e, t);
}
function Su(e, t) {
  return Ps(2048, 8, e, t);
}
function Rp(e, t) {
  return Ps(4, 2, e, t);
}
function Op(e, t) {
  return Ps(4, 4, e, t);
}
function _p(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Ap(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null), Ps(4, 4, _p.bind(null, t, e), n)
  );
}
function Eu() {}
function Mp(e, t) {
  var n = lt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && xu(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function Lp(e, t) {
  var n = lt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && xu(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function Ip(e, t, n) {
  return Kn & 21
    ? (vt(n, t) || ((n = Uf()), (ue.lanes |= n), (Yn |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (ze = !0)), (e.memoizedState = n));
}
function Jg(e, t) {
  var n = J;
  (J = n !== 0 && 4 > n ? n : 4), e(!0);
  var r = xl.transition;
  xl.transition = {};
  try {
    e(!1), t();
  } finally {
    (J = n), (xl.transition = r);
  }
}
function Dp() {
  return lt().memoizedState;
}
function ev(e, t, n) {
  var r = Sn(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    zp(e))
  )
    Fp(t, n);
  else if (((n = xp(e, t, n, r)), n !== null)) {
    var o = Me();
    gt(n, e, r, o), $p(n, t, r);
  }
}
function tv(e, t, n) {
  var r = Sn(e),
    o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (zp(e)) Fp(t, o);
  else {
    var i = e.alternate;
    if (
      e.lanes === 0 &&
      (i === null || i.lanes === 0) &&
      ((i = t.lastRenderedReducer), i !== null)
    )
      try {
        var s = t.lastRenderedState,
          l = i(s, n);
        if (((o.hasEagerState = !0), (o.eagerState = l), vt(l, s))) {
          var a = t.interleaved;
          a === null
            ? ((o.next = o), hu(t))
            : ((o.next = a.next), (a.next = o)),
            (t.interleaved = o);
          return;
        }
      } catch {
      } finally {
      }
    (n = xp(e, t, o, r)),
      n !== null && ((o = Me()), gt(n, e, r, o), $p(n, t, r));
  }
}
function zp(e) {
  var t = e.alternate;
  return e === ue || (t !== null && t === ue);
}
function Fp(e, t) {
  yo = os = !0;
  var n = e.pending;
  n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t);
}
function $p(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    (r &= e.pendingLanes), (n |= r), (t.lanes = n), eu(e, n);
  }
}
var is = {
    readContext: st,
    useCallback: Ne,
    useContext: Ne,
    useEffect: Ne,
    useImperativeHandle: Ne,
    useInsertionEffect: Ne,
    useLayoutEffect: Ne,
    useMemo: Ne,
    useReducer: Ne,
    useRef: Ne,
    useState: Ne,
    useDebugValue: Ne,
    useDeferredValue: Ne,
    useTransition: Ne,
    useMutableSource: Ne,
    useSyncExternalStore: Ne,
    useId: Ne,
    unstable_isNewReconciler: !1,
  },
  nv = {
    readContext: st,
    useCallback: function (e, t) {
      return (Ct().memoizedState = [e, t === void 0 ? null : t]), e;
    },
    useContext: st,
    useEffect: Qc,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        Ai(4194308, 4, _p.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return Ai(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return Ai(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = Ct();
      return (
        (t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e
      );
    },
    useReducer: function (e, t, n) {
      var r = Ct();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = ev.bind(null, ue, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = Ct();
      return (e = { current: e }), (t.memoizedState = e);
    },
    useState: Hc,
    useDebugValue: Eu,
    useDeferredValue: function (e) {
      return (Ct().memoizedState = e);
    },
    useTransition: function () {
      var e = Hc(!1),
        t = e[0];
      return (e = Jg.bind(null, e[1])), (Ct().memoizedState = e), [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = ue,
        o = Ct();
      if (se) {
        if (n === void 0) throw Error(j(407));
        n = n();
      } else {
        if (((n = t()), xe === null)) throw Error(j(349));
        Kn & 30 || Cp(r, t, n);
      }
      o.memoizedState = n;
      var i = { value: n, getSnapshot: t };
      return (
        (o.queue = i),
        Qc(Np.bind(null, r, i, e), [e]),
        (r.flags |= 2048),
        zo(9, kp.bind(null, r, i, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = Ct(),
        t = xe.identifierPrefix;
      if (se) {
        var n = Ft,
          r = zt;
        (n = (r & ~(1 << (32 - mt(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Io++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":");
      } else (n = Zg++), (t = ":" + t + "r" + n.toString(32) + ":");
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  rv = {
    readContext: st,
    useCallback: Mp,
    useContext: st,
    useEffect: Su,
    useImperativeHandle: Ap,
    useInsertionEffect: Rp,
    useLayoutEffect: Op,
    useMemo: Lp,
    useReducer: wl,
    useRef: jp,
    useState: function () {
      return wl(Do);
    },
    useDebugValue: Eu,
    useDeferredValue: function (e) {
      var t = lt();
      return Ip(t, me.memoizedState, e);
    },
    useTransition: function () {
      var e = wl(Do)[0],
        t = lt().memoizedState;
      return [e, t];
    },
    useMutableSource: Sp,
    useSyncExternalStore: Ep,
    useId: Dp,
    unstable_isNewReconciler: !1,
  },
  ov = {
    readContext: st,
    useCallback: Mp,
    useContext: st,
    useEffect: Su,
    useImperativeHandle: Ap,
    useInsertionEffect: Rp,
    useLayoutEffect: Op,
    useMemo: Lp,
    useReducer: bl,
    useRef: jp,
    useState: function () {
      return bl(Do);
    },
    useDebugValue: Eu,
    useDeferredValue: function (e) {
      var t = lt();
      return me === null ? (t.memoizedState = e) : Ip(t, me.memoizedState, e);
    },
    useTransition: function () {
      var e = bl(Do)[0],
        t = lt().memoizedState;
      return [e, t];
    },
    useMutableSource: Sp,
    useSyncExternalStore: Ep,
    useId: Dp,
    unstable_isNewReconciler: !1,
  };
function ct(e, t) {
  if (e && e.defaultProps) {
    (t = ce({}, t)), (e = e.defaultProps);
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function ua(e, t, n, r) {
  (t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : ce({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Ts = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Jn(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = Me(),
      o = Sn(e),
      i = $t(r, o);
    (i.payload = t),
      n != null && (i.callback = n),
      (t = wn(e, i, o)),
      t !== null && (gt(t, e, o, r), Oi(t, e, o));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = Me(),
      o = Sn(e),
      i = $t(r, o);
    (i.tag = 1),
      (i.payload = t),
      n != null && (i.callback = n),
      (t = wn(e, i, o)),
      t !== null && (gt(t, e, o, r), Oi(t, e, o));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = Me(),
      r = Sn(e),
      o = $t(n, r);
    (o.tag = 2),
      t != null && (o.callback = t),
      (t = wn(e, o, r)),
      t !== null && (gt(t, e, r, n), Oi(t, e, r));
  },
};
function Kc(e, t, n, r, o, i, s) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, i, s)
      : t.prototype && t.prototype.isPureReactComponent
      ? !Ro(n, r) || !Ro(o, i)
      : !0
  );
}
function Up(e, t, n) {
  var r = !1,
    o = kn,
    i = t.contextType;
  return (
    typeof i == "object" && i !== null
      ? (i = st(i))
      : ((o = $e(t) ? Hn : Re.current),
        (r = t.contextTypes),
        (i = (r = r != null) ? Dr(e, o) : kn)),
    (t = new t(n, i)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Ts),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = o),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    t
  );
}
function Yc(e, t, n, r) {
  (e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Ts.enqueueReplaceState(t, t.state, null);
}
function ca(e, t, n, r) {
  var o = e.stateNode;
  (o.props = n), (o.state = e.memoizedState), (o.refs = {}), mu(e);
  var i = t.contextType;
  typeof i == "object" && i !== null
    ? (o.context = st(i))
    : ((i = $e(t) ? Hn : Re.current), (o.context = Dr(e, i))),
    (o.state = e.memoizedState),
    (i = t.getDerivedStateFromProps),
    typeof i == "function" && (ua(e, t, i, n), (o.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof o.getSnapshotBeforeUpdate == "function" ||
      (typeof o.UNSAFE_componentWillMount != "function" &&
        typeof o.componentWillMount != "function") ||
      ((t = o.state),
      typeof o.componentWillMount == "function" && o.componentWillMount(),
      typeof o.UNSAFE_componentWillMount == "function" &&
        o.UNSAFE_componentWillMount(),
      t !== o.state && Ts.enqueueReplaceState(o, o.state, null),
      ns(e, n, o, r),
      (o.state = e.memoizedState)),
    typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function Ur(e, t) {
  try {
    var n = "",
      r = t;
    do (n += _0(r)), (r = r.return);
    while (r);
    var o = n;
  } catch (i) {
    o =
      `
Error generating stack: ` +
      i.message +
      `
` +
      i.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function Sl(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function da(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var iv = typeof WeakMap == "function" ? WeakMap : Map;
function Bp(e, t, n) {
  (n = $t(-1, n)), (n.tag = 3), (n.payload = { element: null });
  var r = t.value;
  return (
    (n.callback = function () {
      ls || ((ls = !0), (ba = r)), da(e, t);
    }),
    n
  );
}
function Vp(e, t, n) {
  (n = $t(-1, n)), (n.tag = 3);
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    (n.payload = function () {
      return r(o);
    }),
      (n.callback = function () {
        da(e, t);
      });
  }
  var i = e.stateNode;
  return (
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (n.callback = function () {
        da(e, t),
          typeof r != "function" &&
            (bn === null ? (bn = new Set([this])) : bn.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: s !== null ? s : "",
        });
      }),
    n
  );
}
function Gc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new iv();
    var o = new Set();
    r.set(t, o);
  } else (o = r.get(t)), o === void 0 && ((o = new Set()), r.set(t, o));
  o.has(n) || (o.add(n), (e = xv.bind(null, e, t, n)), t.then(e, e));
}
function qc(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Xc(e, t, n, r, o) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = o), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = $t(-1, 1)), (t.tag = 2), wn(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var sv = Kt.ReactCurrentOwner,
  ze = !1;
function _e(e, t, n, r) {
  t.child = e === null ? yp(t, null, n, r) : Fr(t, e.child, n, r);
}
function Zc(e, t, n, r, o) {
  n = n.render;
  var i = t.ref;
  return (
    Sr(t, o),
    (r = wu(e, t, n, r, i, o)),
    (n = bu()),
    e !== null && !ze
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~o),
        Wt(e, t, o))
      : (se && n && au(t), (t.flags |= 1), _e(e, t, r, o), t.child)
  );
}
function Jc(e, t, n, r, o) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" &&
      !Ou(i) &&
      i.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = i), Wp(e, t, i, r, o))
      : ((e = Di(n.type, null, r, t, t.mode, o)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((i = e.child), !(e.lanes & o))) {
    var s = i.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : Ro), n(s, r) && e.ref === t.ref)
    )
      return Wt(e, t, o);
  }
  return (
    (t.flags |= 1),
    (e = En(i, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Wp(e, t, n, r, o) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (Ro(i, r) && e.ref === t.ref)
      if (((ze = !1), (t.pendingProps = r = i), (e.lanes & o) !== 0))
        e.flags & 131072 && (ze = !0);
      else return (t.lanes = e.lanes), Wt(e, t, o);
  }
  return fa(e, t, n, r, o);
}
function Hp(e, t, n) {
  var r = t.pendingProps,
    o = r.children,
    i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        te(vr, Ke),
        (Ke |= n);
    else {
      if (!(n & 1073741824))
        return (
          (e = i !== null ? i.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          te(vr, Ke),
          (Ke |= e),
          null
        );
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = i !== null ? i.baseLanes : n),
        te(vr, Ke),
        (Ke |= r);
    }
  else
    i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
      te(vr, Ke),
      (Ke |= r);
  return _e(e, t, o, n), t.child;
}
function Qp(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function fa(e, t, n, r, o) {
  var i = $e(n) ? Hn : Re.current;
  return (
    (i = Dr(t, i)),
    Sr(t, o),
    (n = wu(e, t, n, r, i, o)),
    (r = bu()),
    e !== null && !ze
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~o),
        Wt(e, t, o))
      : (se && r && au(t), (t.flags |= 1), _e(e, t, n, o), t.child)
  );
}
function ed(e, t, n, r, o) {
  if ($e(n)) {
    var i = !0;
    Xi(t);
  } else i = !1;
  if ((Sr(t, o), t.stateNode === null))
    Mi(e, t), Up(t, n, r), ca(t, n, r, o), (r = !0);
  else if (e === null) {
    var s = t.stateNode,
      l = t.memoizedProps;
    s.props = l;
    var a = s.context,
      u = n.contextType;
    typeof u == "object" && u !== null
      ? (u = st(u))
      : ((u = $e(n) ? Hn : Re.current), (u = Dr(t, u)));
    var f = n.getDerivedStateFromProps,
      p =
        typeof f == "function" ||
        typeof s.getSnapshotBeforeUpdate == "function";
    p ||
      (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
        typeof s.componentWillReceiveProps != "function") ||
      ((l !== r || a !== u) && Yc(t, s, r, u)),
      (on = !1);
    var c = t.memoizedState;
    (s.state = c),
      ns(t, r, s, o),
      (a = t.memoizedState),
      l !== r || c !== a || Fe.current || on
        ? (typeof f == "function" && (ua(t, n, f, r), (a = t.memoizedState)),
          (l = on || Kc(t, n, l, r, c, a, u))
            ? (p ||
                (typeof s.UNSAFE_componentWillMount != "function" &&
                  typeof s.componentWillMount != "function") ||
                (typeof s.componentWillMount == "function" &&
                  s.componentWillMount(),
                typeof s.UNSAFE_componentWillMount == "function" &&
                  s.UNSAFE_componentWillMount()),
              typeof s.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = a)),
          (s.props = r),
          (s.state = a),
          (s.context = u),
          (r = l))
        : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1));
  } else {
    (s = t.stateNode),
      wp(e, t),
      (l = t.memoizedProps),
      (u = t.type === t.elementType ? l : ct(t.type, l)),
      (s.props = u),
      (p = t.pendingProps),
      (c = s.context),
      (a = n.contextType),
      typeof a == "object" && a !== null
        ? (a = st(a))
        : ((a = $e(n) ? Hn : Re.current), (a = Dr(t, a)));
    var y = n.getDerivedStateFromProps;
    (f =
      typeof y == "function" ||
      typeof s.getSnapshotBeforeUpdate == "function") ||
      (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
        typeof s.componentWillReceiveProps != "function") ||
      ((l !== p || c !== a) && Yc(t, s, r, a)),
      (on = !1),
      (c = t.memoizedState),
      (s.state = c),
      ns(t, r, s, o);
    var x = t.memoizedState;
    l !== p || c !== x || Fe.current || on
      ? (typeof y == "function" && (ua(t, n, y, r), (x = t.memoizedState)),
        (u = on || Kc(t, n, u, r, c, x, a) || !1)
          ? (f ||
              (typeof s.UNSAFE_componentWillUpdate != "function" &&
                typeof s.componentWillUpdate != "function") ||
              (typeof s.componentWillUpdate == "function" &&
                s.componentWillUpdate(r, x, a),
              typeof s.UNSAFE_componentWillUpdate == "function" &&
                s.UNSAFE_componentWillUpdate(r, x, a)),
            typeof s.componentDidUpdate == "function" && (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof s.componentDidUpdate != "function" ||
              (l === e.memoizedProps && c === e.memoizedState) ||
              (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" ||
              (l === e.memoizedProps && c === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = x)),
        (s.props = r),
        (s.state = x),
        (s.context = a),
        (r = u))
      : (typeof s.componentDidUpdate != "function" ||
          (l === e.memoizedProps && c === e.memoizedState) ||
          (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" ||
          (l === e.memoizedProps && c === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return pa(e, t, n, r, i, o);
}
function pa(e, t, n, r, o, i) {
  Qp(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return o && Fc(t, n, !1), Wt(e, t, i);
  (r = t.stateNode), (sv.current = t);
  var l =
    s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && s
      ? ((t.child = Fr(t, e.child, null, i)), (t.child = Fr(t, null, l, i)))
      : _e(e, t, l, i),
    (t.memoizedState = r.state),
    o && Fc(t, n, !0),
    t.child
  );
}
function Kp(e) {
  var t = e.stateNode;
  t.pendingContext
    ? zc(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && zc(e, t.context, !1),
    gu(e, t.containerInfo);
}
function td(e, t, n, r, o) {
  return zr(), cu(o), (t.flags |= 256), _e(e, t, n, r), t.child;
}
var ha = { dehydrated: null, treeContext: null, retryLane: 0 };
function ma(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Yp(e, t, n) {
  var r = t.pendingProps,
    o = ae.current,
    i = !1,
    s = (t.flags & 128) !== 0,
    l;
  if (
    ((l = s) ||
      (l = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
    l
      ? ((i = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (o |= 1),
    te(ae, o & 1),
    e === null)
  )
    return (
      la(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((s = r.children),
          (e = r.fallback),
          i
            ? ((r = t.mode),
              (i = t.child),
              (s = { mode: "hidden", children: s }),
              !(r & 1) && i !== null
                ? ((i.childLanes = 0), (i.pendingProps = s))
                : (i = Os(s, r, 0, null)),
              (e = Wn(e, r, n, null)),
              (i.return = t),
              (e.return = t),
              (i.sibling = e),
              (t.child = i),
              (t.child.memoizedState = ma(n)),
              (t.memoizedState = ha),
              e)
            : Cu(t, s))
    );
  if (((o = e.memoizedState), o !== null && ((l = o.dehydrated), l !== null)))
    return lv(e, t, s, r, l, o, n);
  if (i) {
    (i = r.fallback), (s = t.mode), (o = e.child), (l = o.sibling);
    var a = { mode: "hidden", children: r.children };
    return (
      !(s & 1) && t.child !== o
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = a),
          (t.deletions = null))
        : ((r = En(o, a)), (r.subtreeFlags = o.subtreeFlags & 14680064)),
      l !== null ? (i = En(l, i)) : ((i = Wn(i, s, n, null)), (i.flags |= 2)),
      (i.return = t),
      (r.return = t),
      (r.sibling = i),
      (t.child = r),
      (r = i),
      (i = t.child),
      (s = e.child.memoizedState),
      (s =
        s === null
          ? ma(n)
          : {
              baseLanes: s.baseLanes | n,
              cachePool: null,
              transitions: s.transitions,
            }),
      (i.memoizedState = s),
      (i.childLanes = e.childLanes & ~n),
      (t.memoizedState = ha),
      r
    );
  }
  return (
    (i = e.child),
    (e = i.sibling),
    (r = En(i, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function Cu(e, t) {
  return (
    (t = Os({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function vi(e, t, n, r) {
  return (
    r !== null && cu(r),
    Fr(t, e.child, null, n),
    (e = Cu(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function lv(e, t, n, r, o, i, s) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = Sl(Error(j(422)))), vi(e, t, s, r))
      : t.memoizedState !== null
      ? ((t.child = e.child), (t.flags |= 128), null)
      : ((i = r.fallback),
        (o = t.mode),
        (r = Os({ mode: "visible", children: r.children }, o, 0, null)),
        (i = Wn(i, o, s, null)),
        (i.flags |= 2),
        (r.return = t),
        (i.return = t),
        (r.sibling = i),
        (t.child = r),
        t.mode & 1 && Fr(t, e.child, null, s),
        (t.child.memoizedState = ma(s)),
        (t.memoizedState = ha),
        i);
  if (!(t.mode & 1)) return vi(e, t, s, null);
  if (o.data === "$!") {
    if (((r = o.nextSibling && o.nextSibling.dataset), r)) var l = r.dgst;
    return (r = l), (i = Error(j(419))), (r = Sl(i, r, void 0)), vi(e, t, s, r);
  }
  if (((l = (s & e.childLanes) !== 0), ze || l)) {
    if (((r = xe), r !== null)) {
      switch (s & -s) {
        case 4:
          o = 2;
          break;
        case 16:
          o = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          o = 32;
          break;
        case 536870912:
          o = 268435456;
          break;
        default:
          o = 0;
      }
      (o = o & (r.suspendedLanes | s) ? 0 : o),
        o !== 0 &&
          o !== i.retryLane &&
          ((i.retryLane = o), Vt(e, o), gt(r, e, o, -1));
    }
    return Ru(), (r = Sl(Error(j(421)))), vi(e, t, s, r);
  }
  return o.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = wv.bind(null, e)),
      (o._reactRetry = t),
      null)
    : ((e = i.treeContext),
      (Ge = xn(o.nextSibling)),
      (qe = t),
      (se = !0),
      (ht = null),
      e !== null &&
        ((nt[rt++] = zt),
        (nt[rt++] = Ft),
        (nt[rt++] = Qn),
        (zt = e.id),
        (Ft = e.overflow),
        (Qn = t)),
      (t = Cu(t, r.children)),
      (t.flags |= 4096),
      t);
}
function nd(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), aa(e.return, t, n);
}
function El(e, t, n, r, o) {
  var i = e.memoizedState;
  i === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: o,
      })
    : ((i.isBackwards = t),
      (i.rendering = null),
      (i.renderingStartTime = 0),
      (i.last = r),
      (i.tail = n),
      (i.tailMode = o));
}
function Gp(e, t, n) {
  var r = t.pendingProps,
    o = r.revealOrder,
    i = r.tail;
  if ((_e(e, t, r.children, n), (r = ae.current), r & 2))
    (r = (r & 1) | 2), (t.flags |= 128);
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && nd(e, n, t);
        else if (e.tag === 19) nd(e, n, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    r &= 1;
  }
  if ((te(ae, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (o) {
      case "forwards":
        for (n = t.child, o = null; n !== null; )
          (e = n.alternate),
            e !== null && rs(e) === null && (o = n),
            (n = n.sibling);
        (n = o),
          n === null
            ? ((o = t.child), (t.child = null))
            : ((o = n.sibling), (n.sibling = null)),
          El(t, !1, o, n, i);
        break;
      case "backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (((e = o.alternate), e !== null && rs(e) === null)) {
            t.child = o;
            break;
          }
          (e = o.sibling), (o.sibling = n), (n = o), (o = e);
        }
        El(t, !0, n, null, i);
        break;
      case "together":
        El(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Mi(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function Wt(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (Yn |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(j(153));
  if (t.child !== null) {
    for (
      e = t.child, n = En(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;

    )
      (e = e.sibling), (n = n.sibling = En(e, e.pendingProps)), (n.return = t);
    n.sibling = null;
  }
  return t.child;
}
function av(e, t, n) {
  switch (t.tag) {
    case 3:
      Kp(t), zr();
      break;
    case 5:
      bp(t);
      break;
    case 1:
      $e(t.type) && Xi(t);
      break;
    case 4:
      gu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        o = t.memoizedProps.value;
      te(es, r._currentValue), (r._currentValue = o);
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (te(ae, ae.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
          ? Yp(e, t, n)
          : (te(ae, ae.current & 1),
            (e = Wt(e, t, n)),
            e !== null ? e.sibling : null);
      te(ae, ae.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return Gp(e, t, n);
        t.flags |= 128;
      }
      if (
        ((o = t.memoizedState),
        o !== null &&
          ((o.rendering = null), (o.tail = null), (o.lastEffect = null)),
        te(ae, ae.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return (t.lanes = 0), Hp(e, t, n);
  }
  return Wt(e, t, n);
}
var qp, ga, Xp, Zp;
qp = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      (n.child.return = n), (n = n.child);
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    (n.sibling.return = n.return), (n = n.sibling);
  }
};
ga = function () {};
Xp = function (e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    (e = t.stateNode), zn(Rt.current);
    var i = null;
    switch (n) {
      case "input":
        (o = zl(e, o)), (r = zl(e, r)), (i = []);
        break;
      case "select":
        (o = ce({}, o, { value: void 0 })),
          (r = ce({}, r, { value: void 0 })),
          (i = []);
        break;
      case "textarea":
        (o = Ul(e, o)), (r = Ul(e, r)), (i = []);
        break;
      default:
        typeof o.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = Gi);
    }
    Vl(n, r);
    var s;
    n = null;
    for (u in o)
      if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null)
        if (u === "style") {
          var l = o[u];
          for (s in l) l.hasOwnProperty(s) && (n || (n = {}), (n[s] = ""));
        } else
          u !== "dangerouslySetInnerHTML" &&
            u !== "children" &&
            u !== "suppressContentEditableWarning" &&
            u !== "suppressHydrationWarning" &&
            u !== "autoFocus" &&
            (Eo.hasOwnProperty(u)
              ? i || (i = [])
              : (i = i || []).push(u, null));
    for (u in r) {
      var a = r[u];
      if (
        ((l = o != null ? o[u] : void 0),
        r.hasOwnProperty(u) && a !== l && (a != null || l != null))
      )
        if (u === "style")
          if (l) {
            for (s in l)
              !l.hasOwnProperty(s) ||
                (a && a.hasOwnProperty(s)) ||
                (n || (n = {}), (n[s] = ""));
            for (s in a)
              a.hasOwnProperty(s) &&
                l[s] !== a[s] &&
                (n || (n = {}), (n[s] = a[s]));
          } else n || (i || (i = []), i.push(u, n)), (n = a);
        else
          u === "dangerouslySetInnerHTML"
            ? ((a = a ? a.__html : void 0),
              (l = l ? l.__html : void 0),
              a != null && l !== a && (i = i || []).push(u, a))
            : u === "children"
            ? (typeof a != "string" && typeof a != "number") ||
              (i = i || []).push(u, "" + a)
            : u !== "suppressContentEditableWarning" &&
              u !== "suppressHydrationWarning" &&
              (Eo.hasOwnProperty(u)
                ? (a != null && u === "onScroll" && oe("scroll", e),
                  i || l === a || (i = []))
                : (i = i || []).push(u, a));
    }
    n && (i = i || []).push("style", n);
    var u = i;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Zp = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function oo(e, t) {
  if (!se)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), (t = t.sibling);
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), (n = n.sibling);
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function Pe(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var o = e.child; o !== null; )
      (n |= o.lanes | o.childLanes),
        (r |= o.subtreeFlags & 14680064),
        (r |= o.flags & 14680064),
        (o.return = e),
        (o = o.sibling);
  else
    for (o = e.child; o !== null; )
      (n |= o.lanes | o.childLanes),
        (r |= o.subtreeFlags),
        (r |= o.flags),
        (o.return = e),
        (o = o.sibling);
  return (e.subtreeFlags |= r), (e.childLanes = n), t;
}
function uv(e, t, n) {
  var r = t.pendingProps;
  switch ((uu(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return Pe(t), null;
    case 1:
      return $e(t.type) && qi(), Pe(t), null;
    case 3:
      return (
        (r = t.stateNode),
        $r(),
        ie(Fe),
        ie(Re),
        yu(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (mi(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), ht !== null && (Ca(ht), (ht = null)))),
        ga(e, t),
        Pe(t),
        null
      );
    case 5:
      vu(t);
      var o = zn(Lo.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        Xp(e, t, n, r, o),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(j(166));
          return Pe(t), null;
        }
        if (((e = zn(Rt.current)), mi(t))) {
          (r = t.stateNode), (n = t.type);
          var i = t.memoizedProps;
          switch (((r[Tt] = t), (r[Ao] = i), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              oe("cancel", r), oe("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              oe("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < fo.length; o++) oe(fo[o], r);
              break;
            case "source":
              oe("error", r);
              break;
            case "img":
            case "image":
            case "link":
              oe("error", r), oe("load", r);
              break;
            case "details":
              oe("toggle", r);
              break;
            case "input":
              dc(r, i), oe("invalid", r);
              break;
            case "select":
              (r._wrapperState = { wasMultiple: !!i.multiple }),
                oe("invalid", r);
              break;
            case "textarea":
              pc(r, i), oe("invalid", r);
          }
          Vl(n, i), (o = null);
          for (var s in i)
            if (i.hasOwnProperty(s)) {
              var l = i[s];
              s === "children"
                ? typeof l == "string"
                  ? r.textContent !== l &&
                    (i.suppressHydrationWarning !== !0 &&
                      hi(r.textContent, l, e),
                    (o = ["children", l]))
                  : typeof l == "number" &&
                    r.textContent !== "" + l &&
                    (i.suppressHydrationWarning !== !0 &&
                      hi(r.textContent, l, e),
                    (o = ["children", "" + l]))
                : Eo.hasOwnProperty(s) &&
                  l != null &&
                  s === "onScroll" &&
                  oe("scroll", r);
            }
          switch (n) {
            case "input":
              si(r), fc(r, i, !0);
              break;
            case "textarea":
              si(r), hc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = Gi);
          }
          (r = o), (t.updateQueue = r), r !== null && (t.flags |= 4);
        } else {
          (s = o.nodeType === 9 ? o : o.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Nf(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = s.createElement("div")),
                  (e.innerHTML = "<script></script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                ? (e = s.createElement(n, { is: r.is }))
                : ((e = s.createElement(n)),
                  n === "select" &&
                    ((s = e),
                    r.multiple
                      ? (s.multiple = !0)
                      : r.size && (s.size = r.size)))
              : (e = s.createElementNS(e, n)),
            (e[Tt] = t),
            (e[Ao] = r),
            qp(e, t, !1, !1),
            (t.stateNode = e);
          e: {
            switch (((s = Wl(n, r)), n)) {
              case "dialog":
                oe("cancel", e), oe("close", e), (o = r);
                break;
              case "iframe":
              case "object":
              case "embed":
                oe("load", e), (o = r);
                break;
              case "video":
              case "audio":
                for (o = 0; o < fo.length; o++) oe(fo[o], e);
                o = r;
                break;
              case "source":
                oe("error", e), (o = r);
                break;
              case "img":
              case "image":
              case "link":
                oe("error", e), oe("load", e), (o = r);
                break;
              case "details":
                oe("toggle", e), (o = r);
                break;
              case "input":
                dc(e, r), (o = zl(e, r)), oe("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                (e._wrapperState = { wasMultiple: !!r.multiple }),
                  (o = ce({}, r, { value: void 0 })),
                  oe("invalid", e);
                break;
              case "textarea":
                pc(e, r), (o = Ul(e, r)), oe("invalid", e);
                break;
              default:
                o = r;
            }
            Vl(n, o), (l = o);
            for (i in l)
              if (l.hasOwnProperty(i)) {
                var a = l[i];
                i === "style"
                  ? jf(e, a)
                  : i === "dangerouslySetInnerHTML"
                  ? ((a = a ? a.__html : void 0), a != null && Pf(e, a))
                  : i === "children"
                  ? typeof a == "string"
                    ? (n !== "textarea" || a !== "") && Co(e, a)
                    : typeof a == "number" && Co(e, "" + a)
                  : i !== "suppressContentEditableWarning" &&
                    i !== "suppressHydrationWarning" &&
                    i !== "autoFocus" &&
                    (Eo.hasOwnProperty(i)
                      ? a != null && i === "onScroll" && oe("scroll", e)
                      : a != null && Ya(e, i, a, s));
              }
            switch (n) {
              case "input":
                si(e), fc(e, r, !1);
                break;
              case "textarea":
                si(e), hc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Cn(r.value));
                break;
              case "select":
                (e.multiple = !!r.multiple),
                  (i = r.value),
                  i != null
                    ? yr(e, !!r.multiple, i, !1)
                    : r.defaultValue != null &&
                      yr(e, !!r.multiple, r.defaultValue, !0);
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Gi);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return Pe(t), null;
    case 6:
      if (e && t.stateNode != null) Zp(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(j(166));
        if (((n = zn(Lo.current)), zn(Rt.current), mi(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[Tt] = t),
            (i = r.nodeValue !== n) && ((e = qe), e !== null))
          )
            switch (e.tag) {
              case 3:
                hi(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  hi(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          i && (t.flags |= 4);
        } else
          (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[Tt] = t),
            (t.stateNode = r);
      }
      return Pe(t), null;
    case 13:
      if (
        (ie(ae),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (se && Ge !== null && t.mode & 1 && !(t.flags & 128))
          gp(), zr(), (t.flags |= 98560), (i = !1);
        else if (((i = mi(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!i) throw Error(j(318));
            if (
              ((i = t.memoizedState),
              (i = i !== null ? i.dehydrated : null),
              !i)
            )
              throw Error(j(317));
            i[Tt] = t;
          } else
            zr(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
          Pe(t), (i = !1);
        } else ht !== null && (Ca(ht), (ht = null)), (i = !0);
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || ae.current & 1 ? ve === 0 && (ve = 3) : Ru())),
          t.updateQueue !== null && (t.flags |= 4),
          Pe(t),
          null);
    case 4:
      return (
        $r(), ga(e, t), e === null && Oo(t.stateNode.containerInfo), Pe(t), null
      );
    case 10:
      return pu(t.type._context), Pe(t), null;
    case 17:
      return $e(t.type) && qi(), Pe(t), null;
    case 19:
      if ((ie(ae), (i = t.memoizedState), i === null)) return Pe(t), null;
      if (((r = (t.flags & 128) !== 0), (s = i.rendering), s === null))
        if (r) oo(i, !1);
        else {
          if (ve !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((s = rs(e)), s !== null)) {
                for (
                  t.flags |= 128,
                    oo(i, !1),
                    r = s.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;

                )
                  (i = n),
                    (e = r),
                    (i.flags &= 14680066),
                    (s = i.alternate),
                    s === null
                      ? ((i.childLanes = 0),
                        (i.lanes = e),
                        (i.child = null),
                        (i.subtreeFlags = 0),
                        (i.memoizedProps = null),
                        (i.memoizedState = null),
                        (i.updateQueue = null),
                        (i.dependencies = null),
                        (i.stateNode = null))
                      : ((i.childLanes = s.childLanes),
                        (i.lanes = s.lanes),
                        (i.child = s.child),
                        (i.subtreeFlags = 0),
                        (i.deletions = null),
                        (i.memoizedProps = s.memoizedProps),
                        (i.memoizedState = s.memoizedState),
                        (i.updateQueue = s.updateQueue),
                        (i.type = s.type),
                        (e = s.dependencies),
                        (i.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling);
                return te(ae, (ae.current & 1) | 2), t.child;
              }
              e = e.sibling;
            }
          i.tail !== null &&
            pe() > Br &&
            ((t.flags |= 128), (r = !0), oo(i, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = rs(s)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              oo(i, !0),
              i.tail === null && i.tailMode === "hidden" && !s.alternate && !se)
            )
              return Pe(t), null;
          } else
            2 * pe() - i.renderingStartTime > Br &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), oo(i, !1), (t.lanes = 4194304));
        i.isBackwards
          ? ((s.sibling = t.child), (t.child = s))
          : ((n = i.last),
            n !== null ? (n.sibling = s) : (t.child = s),
            (i.last = s));
      }
      return i.tail !== null
        ? ((t = i.tail),
          (i.rendering = t),
          (i.tail = t.sibling),
          (i.renderingStartTime = pe()),
          (t.sibling = null),
          (n = ae.current),
          te(ae, r ? (n & 1) | 2 : n & 1),
          t)
        : (Pe(t), null);
    case 22:
    case 23:
      return (
        ju(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? Ke & 1073741824 && (Pe(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : Pe(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(j(156, t.tag));
}
function cv(e, t) {
  switch ((uu(t), t.tag)) {
    case 1:
      return (
        $e(t.type) && qi(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        $r(),
        ie(Fe),
        ie(Re),
        yu(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return vu(t), null;
    case 13:
      if (
        (ie(ae), (e = t.memoizedState), e !== null && e.dehydrated !== null)
      ) {
        if (t.alternate === null) throw Error(j(340));
        zr();
      }
      return (
        (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return ie(ae), null;
    case 4:
      return $r(), null;
    case 10:
      return pu(t.type._context), null;
    case 22:
    case 23:
      return ju(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var yi = !1,
  je = !1,
  dv = typeof WeakSet == "function" ? WeakSet : Set,
  M = null;
function gr(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        fe(e, t, r);
      }
    else n.current = null;
}
function va(e, t, n) {
  try {
    n();
  } catch (r) {
    fe(e, t, r);
  }
}
var rd = !1;
function fv(e, t) {
  if (((ea = Qi), (e = rp()), lu(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var o = r.anchorOffset,
            i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var s = 0,
            l = -1,
            a = -1,
            u = 0,
            f = 0,
            p = e,
            c = null;
          t: for (;;) {
            for (
              var y;
              p !== n || (o !== 0 && p.nodeType !== 3) || (l = s + o),
                p !== i || (r !== 0 && p.nodeType !== 3) || (a = s + r),
                p.nodeType === 3 && (s += p.nodeValue.length),
                (y = p.firstChild) !== null;

            )
              (c = p), (p = y);
            for (;;) {
              if (p === e) break t;
              if (
                (c === n && ++u === o && (l = s),
                c === i && ++f === r && (a = s),
                (y = p.nextSibling) !== null)
              )
                break;
              (p = c), (c = p.parentNode);
            }
            p = y;
          }
          n = l === -1 || a === -1 ? null : { start: l, end: a };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (ta = { focusedElem: e, selectionRange: n }, Qi = !1, M = t; M !== null; )
    if (((t = M), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      (e.return = t), (M = e);
    else
      for (; M !== null; ) {
        t = M;
        try {
          var x = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (x !== null) {
                  var v = x.memoizedProps,
                    b = x.memoizedState,
                    m = t.stateNode,
                    h = m.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? v : ct(t.type, v),
                      b
                    );
                  m.__reactInternalSnapshotBeforeUpdate = h;
                }
                break;
              case 3:
                var g = t.stateNode.containerInfo;
                g.nodeType === 1
                  ? (g.textContent = "")
                  : g.nodeType === 9 &&
                    g.documentElement &&
                    g.removeChild(g.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(j(163));
            }
        } catch (S) {
          fe(t, t.return, S);
        }
        if (((e = t.sibling), e !== null)) {
          (e.return = t.return), (M = e);
          break;
        }
        M = t.return;
      }
  return (x = rd), (rd = !1), x;
}
function xo(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var o = (r = r.next);
    do {
      if ((o.tag & e) === e) {
        var i = o.destroy;
        (o.destroy = void 0), i !== void 0 && va(t, n, i);
      }
      o = o.next;
    } while (o !== r);
  }
}
function js(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function ya(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function Jp(e) {
  var t = e.alternate;
  t !== null && ((e.alternate = null), Jp(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[Tt], delete t[Ao], delete t[oa], delete t[Yg], delete t[Gg])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null);
}
function eh(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function od(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || eh(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      (e.child.return = e), (e = e.child);
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function xa(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = Gi));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (xa(e, t, n), e = e.sibling; e !== null; ) xa(e, t, n), (e = e.sibling);
}
function wa(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && ((e = e.child), e !== null))
    for (wa(e, t, n), e = e.sibling; e !== null; ) wa(e, t, n), (e = e.sibling);
}
var Se = null,
  pt = !1;
function Jt(e, t, n) {
  for (n = n.child; n !== null; ) th(e, t, n), (n = n.sibling);
}
function th(e, t, n) {
  if (jt && typeof jt.onCommitFiberUnmount == "function")
    try {
      jt.onCommitFiberUnmount(bs, n);
    } catch {}
  switch (n.tag) {
    case 5:
      je || gr(n, t);
    case 6:
      var r = Se,
        o = pt;
      (Se = null),
        Jt(e, t, n),
        (Se = r),
        (pt = o),
        Se !== null &&
          (pt
            ? ((e = Se),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : Se.removeChild(n.stateNode));
      break;
    case 18:
      Se !== null &&
        (pt
          ? ((e = Se),
            (n = n.stateNode),
            e.nodeType === 8
              ? gl(e.parentNode, n)
              : e.nodeType === 1 && gl(e, n),
            To(e))
          : gl(Se, n.stateNode));
      break;
    case 4:
      (r = Se),
        (o = pt),
        (Se = n.stateNode.containerInfo),
        (pt = !0),
        Jt(e, t, n),
        (Se = r),
        (pt = o);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !je &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        o = r = r.next;
        do {
          var i = o,
            s = i.destroy;
          (i = i.tag),
            s !== void 0 && (i & 2 || i & 4) && va(n, t, s),
            (o = o.next);
        } while (o !== r);
      }
      Jt(e, t, n);
      break;
    case 1:
      if (
        !je &&
        (gr(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          (r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount();
        } catch (l) {
          fe(n, t, l);
        }
      Jt(e, t, n);
      break;
    case 21:
      Jt(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((je = (r = je) || n.memoizedState !== null), Jt(e, t, n), (je = r))
        : Jt(e, t, n);
      break;
    default:
      Jt(e, t, n);
  }
}
function id(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new dv()),
      t.forEach(function (r) {
        var o = bv.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(o, o));
      });
  }
}
function ut(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var o = n[r];
      try {
        var i = e,
          s = t,
          l = s;
        e: for (; l !== null; ) {
          switch (l.tag) {
            case 5:
              (Se = l.stateNode), (pt = !1);
              break e;
            case 3:
              (Se = l.stateNode.containerInfo), (pt = !0);
              break e;
            case 4:
              (Se = l.stateNode.containerInfo), (pt = !0);
              break e;
          }
          l = l.return;
        }
        if (Se === null) throw Error(j(160));
        th(i, s, o), (Se = null), (pt = !1);
        var a = o.alternate;
        a !== null && (a.return = null), (o.return = null);
      } catch (u) {
        fe(o, t, u);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) nh(t, e), (t = t.sibling);
}
function nh(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((ut(t, e), Et(e), r & 4)) {
        try {
          xo(3, e, e.return), js(3, e);
        } catch (v) {
          fe(e, e.return, v);
        }
        try {
          xo(5, e, e.return);
        } catch (v) {
          fe(e, e.return, v);
        }
      }
      break;
    case 1:
      ut(t, e), Et(e), r & 512 && n !== null && gr(n, n.return);
      break;
    case 5:
      if (
        (ut(t, e),
        Et(e),
        r & 512 && n !== null && gr(n, n.return),
        e.flags & 32)
      ) {
        var o = e.stateNode;
        try {
          Co(o, "");
        } catch (v) {
          fe(e, e.return, v);
        }
      }
      if (r & 4 && ((o = e.stateNode), o != null)) {
        var i = e.memoizedProps,
          s = n !== null ? n.memoizedProps : i,
          l = e.type,
          a = e.updateQueue;
        if (((e.updateQueue = null), a !== null))
          try {
            l === "input" && i.type === "radio" && i.name != null && Cf(o, i),
              Wl(l, s);
            var u = Wl(l, i);
            for (s = 0; s < a.length; s += 2) {
              var f = a[s],
                p = a[s + 1];
              f === "style"
                ? jf(o, p)
                : f === "dangerouslySetInnerHTML"
                ? Pf(o, p)
                : f === "children"
                ? Co(o, p)
                : Ya(o, f, p, u);
            }
            switch (l) {
              case "input":
                Fl(o, i);
                break;
              case "textarea":
                kf(o, i);
                break;
              case "select":
                var c = o._wrapperState.wasMultiple;
                o._wrapperState.wasMultiple = !!i.multiple;
                var y = i.value;
                y != null
                  ? yr(o, !!i.multiple, y, !1)
                  : c !== !!i.multiple &&
                    (i.defaultValue != null
                      ? yr(o, !!i.multiple, i.defaultValue, !0)
                      : yr(o, !!i.multiple, i.multiple ? [] : "", !1));
            }
            o[Ao] = i;
          } catch (v) {
            fe(e, e.return, v);
          }
      }
      break;
    case 6:
      if ((ut(t, e), Et(e), r & 4)) {
        if (e.stateNode === null) throw Error(j(162));
        (o = e.stateNode), (i = e.memoizedProps);
        try {
          o.nodeValue = i;
        } catch (v) {
          fe(e, e.return, v);
        }
      }
      break;
    case 3:
      if (
        (ut(t, e), Et(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          To(t.containerInfo);
        } catch (v) {
          fe(e, e.return, v);
        }
      break;
    case 4:
      ut(t, e), Et(e);
      break;
    case 13:
      ut(t, e),
        Et(e),
        (o = e.child),
        o.flags & 8192 &&
          ((i = o.memoizedState !== null),
          (o.stateNode.isHidden = i),
          !i ||
            (o.alternate !== null && o.alternate.memoizedState !== null) ||
            (Pu = pe())),
        r & 4 && id(e);
      break;
    case 22:
      if (
        ((f = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((je = (u = je) || f), ut(t, e), (je = u)) : ut(t, e),
        Et(e),
        r & 8192)
      ) {
        if (
          ((u = e.memoizedState !== null),
          (e.stateNode.isHidden = u) && !f && e.mode & 1)
        )
          for (M = e, f = e.child; f !== null; ) {
            for (p = M = f; M !== null; ) {
              switch (((c = M), (y = c.child), c.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  xo(4, c, c.return);
                  break;
                case 1:
                  gr(c, c.return);
                  var x = c.stateNode;
                  if (typeof x.componentWillUnmount == "function") {
                    (r = c), (n = c.return);
                    try {
                      (t = r),
                        (x.props = t.memoizedProps),
                        (x.state = t.memoizedState),
                        x.componentWillUnmount();
                    } catch (v) {
                      fe(r, n, v);
                    }
                  }
                  break;
                case 5:
                  gr(c, c.return);
                  break;
                case 22:
                  if (c.memoizedState !== null) {
                    ld(p);
                    continue;
                  }
              }
              y !== null ? ((y.return = c), (M = y)) : ld(p);
            }
            f = f.sibling;
          }
        e: for (f = null, p = e; ; ) {
          if (p.tag === 5) {
            if (f === null) {
              f = p;
              try {
                (o = p.stateNode),
                  u
                    ? ((i = o.style),
                      typeof i.setProperty == "function"
                        ? i.setProperty("display", "none", "important")
                        : (i.display = "none"))
                    : ((l = p.stateNode),
                      (a = p.memoizedProps.style),
                      (s =
                        a != null && a.hasOwnProperty("display")
                          ? a.display
                          : null),
                      (l.style.display = Tf("display", s)));
              } catch (v) {
                fe(e, e.return, v);
              }
            }
          } else if (p.tag === 6) {
            if (f === null)
              try {
                p.stateNode.nodeValue = u ? "" : p.memoizedProps;
              } catch (v) {
                fe(e, e.return, v);
              }
          } else if (
            ((p.tag !== 22 && p.tag !== 23) ||
              p.memoizedState === null ||
              p === e) &&
            p.child !== null
          ) {
            (p.child.return = p), (p = p.child);
            continue;
          }
          if (p === e) break e;
          for (; p.sibling === null; ) {
            if (p.return === null || p.return === e) break e;
            f === p && (f = null), (p = p.return);
          }
          f === p && (f = null), (p.sibling.return = p.return), (p = p.sibling);
        }
      }
      break;
    case 19:
      ut(t, e), Et(e), r & 4 && id(e);
      break;
    case 21:
      break;
    default:
      ut(t, e), Et(e);
  }
}
function Et(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (eh(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(j(160));
      }
      switch (r.tag) {
        case 5:
          var o = r.stateNode;
          r.flags & 32 && (Co(o, ""), (r.flags &= -33));
          var i = od(e);
          wa(e, i, o);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo,
            l = od(e);
          xa(e, l, s);
          break;
        default:
          throw Error(j(161));
      }
    } catch (a) {
      fe(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function pv(e, t, n) {
  (M = e), rh(e);
}
function rh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; M !== null; ) {
    var o = M,
      i = o.child;
    if (o.tag === 22 && r) {
      var s = o.memoizedState !== null || yi;
      if (!s) {
        var l = o.alternate,
          a = (l !== null && l.memoizedState !== null) || je;
        l = yi;
        var u = je;
        if (((yi = s), (je = a) && !u))
          for (M = o; M !== null; )
            (s = M),
              (a = s.child),
              s.tag === 22 && s.memoizedState !== null
                ? ad(o)
                : a !== null
                ? ((a.return = s), (M = a))
                : ad(o);
        for (; i !== null; ) (M = i), rh(i), (i = i.sibling);
        (M = o), (yi = l), (je = u);
      }
      sd(e);
    } else
      o.subtreeFlags & 8772 && i !== null ? ((i.return = o), (M = i)) : sd(e);
  }
}
function sd(e) {
  for (; M !== null; ) {
    var t = M;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              je || js(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !je)
                if (n === null) r.componentDidMount();
                else {
                  var o =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : ct(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    o,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate
                  );
                }
              var i = t.updateQueue;
              i !== null && Wc(t, i, r);
              break;
            case 3:
              var s = t.updateQueue;
              if (s !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Wc(t, s, n);
              }
              break;
            case 5:
              var l = t.stateNode;
              if (n === null && t.flags & 4) {
                n = l;
                var a = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    a.autoFocus && n.focus();
                    break;
                  case "img":
                    a.src && (n.src = a.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var f = u.memoizedState;
                  if (f !== null) {
                    var p = f.dehydrated;
                    p !== null && To(p);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(j(163));
          }
        je || (t.flags & 512 && ya(t));
      } catch (c) {
        fe(t, t.return, c);
      }
    }
    if (t === e) {
      M = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      (n.return = t.return), (M = n);
      break;
    }
    M = t.return;
  }
}
function ld(e) {
  for (; M !== null; ) {
    var t = M;
    if (t === e) {
      M = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      (n.return = t.return), (M = n);
      break;
    }
    M = t.return;
  }
}
function ad(e) {
  for (; M !== null; ) {
    var t = M;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            js(4, t);
          } catch (a) {
            fe(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              fe(t, o, a);
            }
          }
          var i = t.return;
          try {
            ya(t);
          } catch (a) {
            fe(t, i, a);
          }
          break;
        case 5:
          var s = t.return;
          try {
            ya(t);
          } catch (a) {
            fe(t, s, a);
          }
      }
    } catch (a) {
      fe(t, t.return, a);
    }
    if (t === e) {
      M = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      (l.return = t.return), (M = l);
      break;
    }
    M = t.return;
  }
}
var hv = Math.ceil,
  ss = Kt.ReactCurrentDispatcher,
  ku = Kt.ReactCurrentOwner,
  it = Kt.ReactCurrentBatchConfig,
  q = 0,
  xe = null,
  he = null,
  Ee = 0,
  Ke = 0,
  vr = On(0),
  ve = 0,
  Fo = null,
  Yn = 0,
  Rs = 0,
  Nu = 0,
  wo = null,
  De = null,
  Pu = 0,
  Br = 1 / 0,
  It = null,
  ls = !1,
  ba = null,
  bn = null,
  xi = !1,
  hn = null,
  as = 0,
  bo = 0,
  Sa = null,
  Li = -1,
  Ii = 0;
function Me() {
  return q & 6 ? pe() : Li !== -1 ? Li : (Li = pe());
}
function Sn(e) {
  return e.mode & 1
    ? q & 2 && Ee !== 0
      ? Ee & -Ee
      : Xg.transition !== null
      ? (Ii === 0 && (Ii = Uf()), Ii)
      : ((e = J),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Yf(e.type))),
        e)
    : 1;
}
function gt(e, t, n, r) {
  if (50 < bo) throw ((bo = 0), (Sa = null), Error(j(185)));
  Ko(e, n, r),
    (!(q & 2) || e !== xe) &&
      (e === xe && (!(q & 2) && (Rs |= n), ve === 4 && ln(e, Ee)),
      Ue(e, r),
      n === 1 && q === 0 && !(t.mode & 1) && ((Br = pe() + 500), Ns && _n()));
}
function Ue(e, t) {
  var n = e.callbackNode;
  X0(e, t);
  var r = Hi(e, e === xe ? Ee : 0);
  if (r === 0)
    n !== null && vc(n), (e.callbackNode = null), (e.callbackPriority = 0);
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && vc(n), t === 1))
      e.tag === 0 ? qg(ud.bind(null, e)) : pp(ud.bind(null, e)),
        Qg(function () {
          !(q & 6) && _n();
        }),
        (n = null);
    else {
      switch (Bf(r)) {
        case 1:
          n = Ja;
          break;
        case 4:
          n = Ff;
          break;
        case 16:
          n = Wi;
          break;
        case 536870912:
          n = $f;
          break;
        default:
          n = Wi;
      }
      n = dh(n, oh.bind(null, e));
    }
    (e.callbackPriority = t), (e.callbackNode = n);
  }
}
function oh(e, t) {
  if (((Li = -1), (Ii = 0), q & 6)) throw Error(j(327));
  var n = e.callbackNode;
  if (Er() && e.callbackNode !== n) return null;
  var r = Hi(e, e === xe ? Ee : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = us(e, r);
  else {
    t = r;
    var o = q;
    q |= 2;
    var i = sh();
    (xe !== e || Ee !== t) && ((It = null), (Br = pe() + 500), Vn(e, t));
    do
      try {
        vv();
        break;
      } catch (l) {
        ih(e, l);
      }
    while (!0);
    fu(),
      (ss.current = i),
      (q = o),
      he !== null ? (t = 0) : ((xe = null), (Ee = 0), (t = ve));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((o = Gl(e)), o !== 0 && ((r = o), (t = Ea(e, o)))), t === 1)
    )
      throw ((n = Fo), Vn(e, 0), ln(e, r), Ue(e, pe()), n);
    if (t === 6) ln(e, r);
    else {
      if (
        ((o = e.current.alternate),
        !(r & 30) &&
          !mv(o) &&
          ((t = us(e, r)),
          t === 2 && ((i = Gl(e)), i !== 0 && ((r = i), (t = Ea(e, i)))),
          t === 1))
      )
        throw ((n = Fo), Vn(e, 0), ln(e, r), Ue(e, pe()), n);
      switch (((e.finishedWork = o), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(j(345));
        case 2:
          Ln(e, De, It);
          break;
        case 3:
          if (
            (ln(e, r), (r & 130023424) === r && ((t = Pu + 500 - pe()), 10 < t))
          ) {
            if (Hi(e, 0) !== 0) break;
            if (((o = e.suspendedLanes), (o & r) !== r)) {
              Me(), (e.pingedLanes |= e.suspendedLanes & o);
              break;
            }
            e.timeoutHandle = ra(Ln.bind(null, e, De, It), t);
            break;
          }
          Ln(e, De, It);
          break;
        case 4:
          if ((ln(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var s = 31 - mt(r);
            (i = 1 << s), (s = t[s]), s > o && (o = s), (r &= ~i);
          }
          if (
            ((r = o),
            (r = pe() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                ? 480
                : 1080 > r
                ? 1080
                : 1920 > r
                ? 1920
                : 3e3 > r
                ? 3e3
                : 4320 > r
                ? 4320
                : 1960 * hv(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = ra(Ln.bind(null, e, De, It), r);
            break;
          }
          Ln(e, De, It);
          break;
        case 5:
          Ln(e, De, It);
          break;
        default:
          throw Error(j(329));
      }
    }
  }
  return Ue(e, pe()), e.callbackNode === n ? oh.bind(null, e) : null;
}
function Ea(e, t) {
  var n = wo;
  return (
    e.current.memoizedState.isDehydrated && (Vn(e, t).flags |= 256),
    (e = us(e, t)),
    e !== 2 && ((t = De), (De = n), t !== null && Ca(t)),
    e
  );
}
function Ca(e) {
  De === null ? (De = e) : De.push.apply(De, e);
}
function mv(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var o = n[r],
            i = o.getSnapshot;
          o = o.value;
          try {
            if (!vt(i(), o)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      (n.return = t), (t = n);
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
  }
  return !0;
}
function ln(e, t) {
  for (
    t &= ~Nu,
      t &= ~Rs,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;

  ) {
    var n = 31 - mt(t),
      r = 1 << n;
    (e[n] = -1), (t &= ~r);
  }
}
function ud(e) {
  if (q & 6) throw Error(j(327));
  Er();
  var t = Hi(e, 0);
  if (!(t & 1)) return Ue(e, pe()), null;
  var n = us(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Gl(e);
    r !== 0 && ((t = r), (n = Ea(e, r)));
  }
  if (n === 1) throw ((n = Fo), Vn(e, 0), ln(e, t), Ue(e, pe()), n);
  if (n === 6) throw Error(j(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Ln(e, De, It),
    Ue(e, pe()),
    null
  );
}
function Tu(e, t) {
  var n = q;
  q |= 1;
  try {
    return e(t);
  } finally {
    (q = n), q === 0 && ((Br = pe() + 500), Ns && _n());
  }
}
function Gn(e) {
  hn !== null && hn.tag === 0 && !(q & 6) && Er();
  var t = q;
  q |= 1;
  var n = it.transition,
    r = J;
  try {
    if (((it.transition = null), (J = 1), e)) return e();
  } finally {
    (J = r), (it.transition = n), (q = t), !(q & 6) && _n();
  }
}
function ju() {
  (Ke = vr.current), ie(vr);
}
function Vn(e, t) {
  (e.finishedWork = null), (e.finishedLanes = 0);
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), Hg(n)), he !== null))
    for (n = he.return; n !== null; ) {
      var r = n;
      switch ((uu(r), r.tag)) {
        case 1:
          (r = r.type.childContextTypes), r != null && qi();
          break;
        case 3:
          $r(), ie(Fe), ie(Re), yu();
          break;
        case 5:
          vu(r);
          break;
        case 4:
          $r();
          break;
        case 13:
          ie(ae);
          break;
        case 19:
          ie(ae);
          break;
        case 10:
          pu(r.type._context);
          break;
        case 22:
        case 23:
          ju();
      }
      n = n.return;
    }
  if (
    ((xe = e),
    (he = e = En(e.current, null)),
    (Ee = Ke = t),
    (ve = 0),
    (Fo = null),
    (Nu = Rs = Yn = 0),
    (De = wo = null),
    Dn !== null)
  ) {
    for (t = 0; t < Dn.length; t++)
      if (((n = Dn[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var o = r.next,
          i = n.pending;
        if (i !== null) {
          var s = i.next;
          (i.next = o), (r.next = s);
        }
        n.pending = r;
      }
    Dn = null;
  }
  return e;
}
function ih(e, t) {
  do {
    var n = he;
    try {
      if ((fu(), (_i.current = is), os)) {
        for (var r = ue.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), (r = r.next);
        }
        os = !1;
      }
      if (
        ((Kn = 0),
        (ye = me = ue = null),
        (yo = !1),
        (Io = 0),
        (ku.current = null),
        n === null || n.return === null)
      ) {
        (ve = 1), (Fo = t), (he = null);
        break;
      }
      e: {
        var i = e,
          s = n.return,
          l = n,
          a = t;
        if (
          ((t = Ee),
          (l.flags |= 32768),
          a !== null && typeof a == "object" && typeof a.then == "function")
        ) {
          var u = a,
            f = l,
            p = f.tag;
          if (!(f.mode & 1) && (p === 0 || p === 11 || p === 15)) {
            var c = f.alternate;
            c
              ? ((f.updateQueue = c.updateQueue),
                (f.memoizedState = c.memoizedState),
                (f.lanes = c.lanes))
              : ((f.updateQueue = null), (f.memoizedState = null));
          }
          var y = qc(s);
          if (y !== null) {
            (y.flags &= -257),
              Xc(y, s, l, i, t),
              y.mode & 1 && Gc(i, u, t),
              (t = y),
              (a = u);
            var x = t.updateQueue;
            if (x === null) {
              var v = new Set();
              v.add(a), (t.updateQueue = v);
            } else x.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              Gc(i, u, t), Ru();
              break e;
            }
            a = Error(j(426));
          }
        } else if (se && l.mode & 1) {
          var b = qc(s);
          if (b !== null) {
            !(b.flags & 65536) && (b.flags |= 256),
              Xc(b, s, l, i, t),
              cu(Ur(a, l));
            break e;
          }
        }
        (i = a = Ur(a, l)),
          ve !== 4 && (ve = 2),
          wo === null ? (wo = [i]) : wo.push(i),
          (i = s);
        do {
          switch (i.tag) {
            case 3:
              (i.flags |= 65536), (t &= -t), (i.lanes |= t);
              var m = Bp(i, a, t);
              Vc(i, m);
              break e;
            case 1:
              l = a;
              var h = i.type,
                g = i.stateNode;
              if (
                !(i.flags & 128) &&
                (typeof h.getDerivedStateFromError == "function" ||
                  (g !== null &&
                    typeof g.componentDidCatch == "function" &&
                    (bn === null || !bn.has(g))))
              ) {
                (i.flags |= 65536), (t &= -t), (i.lanes |= t);
                var S = Vp(i, l, t);
                Vc(i, S);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      ah(n);
    } catch (E) {
      (t = E), he === n && n !== null && (he = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function sh() {
  var e = ss.current;
  return (ss.current = is), e === null ? is : e;
}
function Ru() {
  (ve === 0 || ve === 3 || ve === 2) && (ve = 4),
    xe === null || (!(Yn & 268435455) && !(Rs & 268435455)) || ln(xe, Ee);
}
function us(e, t) {
  var n = q;
  q |= 2;
  var r = sh();
  (xe !== e || Ee !== t) && ((It = null), Vn(e, t));
  do
    try {
      gv();
      break;
    } catch (o) {
      ih(e, o);
    }
  while (!0);
  if ((fu(), (q = n), (ss.current = r), he !== null)) throw Error(j(261));
  return (xe = null), (Ee = 0), ve;
}
function gv() {
  for (; he !== null; ) lh(he);
}
function vv() {
  for (; he !== null && !B0(); ) lh(he);
}
function lh(e) {
  var t = ch(e.alternate, e, Ke);
  (e.memoizedProps = e.pendingProps),
    t === null ? ah(e) : (he = t),
    (ku.current = null);
}
function ah(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = cv(n, t)), n !== null)) {
        (n.flags &= 32767), (he = n);
        return;
      }
      if (e !== null)
        (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
      else {
        (ve = 6), (he = null);
        return;
      }
    } else if (((n = uv(n, t, Ke)), n !== null)) {
      he = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      he = t;
      return;
    }
    he = t = e;
  } while (t !== null);
  ve === 0 && (ve = 5);
}
function Ln(e, t, n) {
  var r = J,
    o = it.transition;
  try {
    (it.transition = null), (J = 1), yv(e, t, n, r);
  } finally {
    (it.transition = o), (J = r);
  }
  return null;
}
function yv(e, t, n, r) {
  do Er();
  while (hn !== null);
  if (q & 6) throw Error(j(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(j(177));
  (e.callbackNode = null), (e.callbackPriority = 0);
  var i = n.lanes | n.childLanes;
  if (
    (Z0(e, i),
    e === xe && ((he = xe = null), (Ee = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      xi ||
      ((xi = !0),
      dh(Wi, function () {
        return Er(), null;
      })),
    (i = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || i)
  ) {
    (i = it.transition), (it.transition = null);
    var s = J;
    J = 1;
    var l = q;
    (q |= 4),
      (ku.current = null),
      fv(e, n),
      nh(n, e),
      zg(ta),
      (Qi = !!ea),
      (ta = ea = null),
      (e.current = n),
      pv(n),
      V0(),
      (q = l),
      (J = s),
      (it.transition = i);
  } else e.current = n;
  if (
    (xi && ((xi = !1), (hn = e), (as = o)),
    (i = e.pendingLanes),
    i === 0 && (bn = null),
    Q0(n.stateNode),
    Ue(e, pe()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      (o = t[n]), r(o.value, { componentStack: o.stack, digest: o.digest });
  if (ls) throw ((ls = !1), (e = ba), (ba = null), e);
  return (
    as & 1 && e.tag !== 0 && Er(),
    (i = e.pendingLanes),
    i & 1 ? (e === Sa ? bo++ : ((bo = 0), (Sa = e))) : (bo = 0),
    _n(),
    null
  );
}
function Er() {
  if (hn !== null) {
    var e = Bf(as),
      t = it.transition,
      n = J;
    try {
      if (((it.transition = null), (J = 16 > e ? 16 : e), hn === null))
        var r = !1;
      else {
        if (((e = hn), (hn = null), (as = 0), q & 6)) throw Error(j(331));
        var o = q;
        for (q |= 4, M = e.current; M !== null; ) {
          var i = M,
            s = i.child;
          if (M.flags & 16) {
            var l = i.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var u = l[a];
                for (M = u; M !== null; ) {
                  var f = M;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      xo(8, f, i);
                  }
                  var p = f.child;
                  if (p !== null) (p.return = f), (M = p);
                  else
                    for (; M !== null; ) {
                      f = M;
                      var c = f.sibling,
                        y = f.return;
                      if ((Jp(f), f === u)) {
                        M = null;
                        break;
                      }
                      if (c !== null) {
                        (c.return = y), (M = c);
                        break;
                      }
                      M = y;
                    }
                }
              }
              var x = i.alternate;
              if (x !== null) {
                var v = x.child;
                if (v !== null) {
                  x.child = null;
                  do {
                    var b = v.sibling;
                    (v.sibling = null), (v = b);
                  } while (v !== null);
                }
              }
              M = i;
            }
          }
          if (i.subtreeFlags & 2064 && s !== null) (s.return = i), (M = s);
          else
            e: for (; M !== null; ) {
              if (((i = M), i.flags & 2048))
                switch (i.tag) {
                  case 0:
                  case 11:
                  case 15:
                    xo(9, i, i.return);
                }
              var m = i.sibling;
              if (m !== null) {
                (m.return = i.return), (M = m);
                break e;
              }
              M = i.return;
            }
        }
        var h = e.current;
        for (M = h; M !== null; ) {
          s = M;
          var g = s.child;
          if (s.subtreeFlags & 2064 && g !== null) (g.return = s), (M = g);
          else
            e: for (s = h; M !== null; ) {
              if (((l = M), l.flags & 2048))
                try {
                  switch (l.tag) {
                    case 0:
                    case 11:
                    case 15:
                      js(9, l);
                  }
                } catch (E) {
                  fe(l, l.return, E);
                }
              if (l === s) {
                M = null;
                break e;
              }
              var S = l.sibling;
              if (S !== null) {
                (S.return = l.return), (M = S);
                break e;
              }
              M = l.return;
            }
        }
        if (
          ((q = o), _n(), jt && typeof jt.onPostCommitFiberRoot == "function")
        )
          try {
            jt.onPostCommitFiberRoot(bs, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      (J = n), (it.transition = t);
    }
  }
  return !1;
}
function cd(e, t, n) {
  (t = Ur(n, t)),
    (t = Bp(e, t, 1)),
    (e = wn(e, t, 1)),
    (t = Me()),
    e !== null && (Ko(e, 1, t), Ue(e, t));
}
function fe(e, t, n) {
  if (e.tag === 3) cd(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        cd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (bn === null || !bn.has(r)))
        ) {
          (e = Ur(n, e)),
            (e = Vp(t, e, 1)),
            (t = wn(t, e, 1)),
            (e = Me()),
            t !== null && (Ko(t, 1, e), Ue(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function xv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t),
    (t = Me()),
    (e.pingedLanes |= e.suspendedLanes & n),
    xe === e &&
      (Ee & n) === n &&
      (ve === 4 || (ve === 3 && (Ee & 130023424) === Ee && 500 > pe() - Pu)
        ? Vn(e, 0)
        : (Nu |= n)),
    Ue(e, t);
}
function uh(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = ui), (ui <<= 1), !(ui & 130023424) && (ui = 4194304))
      : (t = 1));
  var n = Me();
  (e = Vt(e, t)), e !== null && (Ko(e, t, n), Ue(e, n));
}
function wv(e) {
  var t = e.memoizedState,
    n = 0;
  t !== null && (n = t.retryLane), uh(e, n);
}
function bv(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        o = e.memoizedState;
      o !== null && (n = o.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(j(314));
  }
  r !== null && r.delete(t), uh(e, n);
}
var ch;
ch = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Fe.current) ze = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return (ze = !1), av(e, t, n);
      ze = !!(e.flags & 131072);
    }
  else (ze = !1), se && t.flags & 1048576 && hp(t, Ji, t.index);
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      Mi(e, t), (e = t.pendingProps);
      var o = Dr(t, Re.current);
      Sr(t, n), (o = wu(null, t, r, e, o, n));
      var i = bu();
      return (
        (t.flags |= 1),
        typeof o == "object" &&
        o !== null &&
        typeof o.render == "function" &&
        o.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            $e(r) ? ((i = !0), Xi(t)) : (i = !1),
            (t.memoizedState =
              o.state !== null && o.state !== void 0 ? o.state : null),
            mu(t),
            (o.updater = Ts),
            (t.stateNode = o),
            (o._reactInternals = t),
            ca(t, r, e, n),
            (t = pa(null, t, r, !0, i, n)))
          : ((t.tag = 0), se && i && au(t), _e(null, t, o, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (Mi(e, t),
          (e = t.pendingProps),
          (o = r._init),
          (r = o(r._payload)),
          (t.type = r),
          (o = t.tag = Ev(r)),
          (e = ct(r, e)),
          o)
        ) {
          case 0:
            t = fa(null, t, r, e, n);
            break e;
          case 1:
            t = ed(null, t, r, e, n);
            break e;
          case 11:
            t = Zc(null, t, r, e, n);
            break e;
          case 14:
            t = Jc(null, t, r, ct(r.type, e), n);
            break e;
        }
        throw Error(j(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : ct(r, o)),
        fa(e, t, r, o, n)
      );
    case 1:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : ct(r, o)),
        ed(e, t, r, o, n)
      );
    case 3:
      e: {
        if ((Kp(t), e === null)) throw Error(j(387));
        (r = t.pendingProps),
          (i = t.memoizedState),
          (o = i.element),
          wp(e, t),
          ns(t, r, null, n);
        var s = t.memoizedState;
        if (((r = s.element), i.isDehydrated))
          if (
            ((i = {
              element: r,
              isDehydrated: !1,
              cache: s.cache,
              pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
              transitions: s.transitions,
            }),
            (t.updateQueue.baseState = i),
            (t.memoizedState = i),
            t.flags & 256)
          ) {
            (o = Ur(Error(j(423)), t)), (t = td(e, t, r, n, o));
            break e;
          } else if (r !== o) {
            (o = Ur(Error(j(424)), t)), (t = td(e, t, r, n, o));
            break e;
          } else
            for (
              Ge = xn(t.stateNode.containerInfo.firstChild),
                qe = t,
                se = !0,
                ht = null,
                n = yp(t, null, r, n),
                t.child = n;
              n;

            )
              (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
        else {
          if ((zr(), r === o)) {
            t = Wt(e, t, n);
            break e;
          }
          _e(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        bp(t),
        e === null && la(t),
        (r = t.type),
        (o = t.pendingProps),
        (i = e !== null ? e.memoizedProps : null),
        (s = o.children),
        na(r, o) ? (s = null) : i !== null && na(r, i) && (t.flags |= 32),
        Qp(e, t),
        _e(e, t, s, n),
        t.child
      );
    case 6:
      return e === null && la(t), null;
    case 13:
      return Yp(e, t, n);
    case 4:
      return (
        gu(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = Fr(t, null, r, n)) : _e(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : ct(r, o)),
        Zc(e, t, r, o, n)
      );
    case 7:
      return _e(e, t, t.pendingProps, n), t.child;
    case 8:
      return _e(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return _e(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (o = t.pendingProps),
          (i = t.memoizedProps),
          (s = o.value),
          te(es, r._currentValue),
          (r._currentValue = s),
          i !== null)
        )
          if (vt(i.value, s)) {
            if (i.children === o.children && !Fe.current) {
              t = Wt(e, t, n);
              break e;
            }
          } else
            for (i = t.child, i !== null && (i.return = t); i !== null; ) {
              var l = i.dependencies;
              if (l !== null) {
                s = i.child;
                for (var a = l.firstContext; a !== null; ) {
                  if (a.context === r) {
                    if (i.tag === 1) {
                      (a = $t(-1, n & -n)), (a.tag = 2);
                      var u = i.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var f = u.pending;
                        f === null
                          ? (a.next = a)
                          : ((a.next = f.next), (f.next = a)),
                          (u.pending = a);
                      }
                    }
                    (i.lanes |= n),
                      (a = i.alternate),
                      a !== null && (a.lanes |= n),
                      aa(i.return, n, t),
                      (l.lanes |= n);
                    break;
                  }
                  a = a.next;
                }
              } else if (i.tag === 10) s = i.type === t.type ? null : i.child;
              else if (i.tag === 18) {
                if (((s = i.return), s === null)) throw Error(j(341));
                (s.lanes |= n),
                  (l = s.alternate),
                  l !== null && (l.lanes |= n),
                  aa(s, n, t),
                  (s = i.sibling);
              } else s = i.child;
              if (s !== null) s.return = i;
              else
                for (s = i; s !== null; ) {
                  if (s === t) {
                    s = null;
                    break;
                  }
                  if (((i = s.sibling), i !== null)) {
                    (i.return = s.return), (s = i);
                    break;
                  }
                  s = s.return;
                }
              i = s;
            }
        _e(e, t, o.children, n), (t = t.child);
      }
      return t;
    case 9:
      return (
        (o = t.type),
        (r = t.pendingProps.children),
        Sr(t, n),
        (o = st(o)),
        (r = r(o)),
        (t.flags |= 1),
        _e(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (o = ct(r, t.pendingProps)),
        (o = ct(r.type, o)),
        Jc(e, t, r, o, n)
      );
    case 15:
      return Wp(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : ct(r, o)),
        Mi(e, t),
        (t.tag = 1),
        $e(r) ? ((e = !0), Xi(t)) : (e = !1),
        Sr(t, n),
        Up(t, r, o),
        ca(t, r, o, n),
        pa(null, t, r, !0, e, n)
      );
    case 19:
      return Gp(e, t, n);
    case 22:
      return Hp(e, t, n);
  }
  throw Error(j(156, t.tag));
};
function dh(e, t) {
  return zf(e, t);
}
function Sv(e, t, n, r) {
  (this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null);
}
function ot(e, t, n, r) {
  return new Sv(e, t, n, r);
}
function Ou(e) {
  return (e = e.prototype), !(!e || !e.isReactComponent);
}
function Ev(e) {
  if (typeof e == "function") return Ou(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === qa)) return 11;
    if (e === Xa) return 14;
  }
  return 2;
}
function En(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = ot(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function Di(e, t, n, r, o, i) {
  var s = 2;
  if (((r = e), typeof e == "function")) Ou(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else
    e: switch (e) {
      case lr:
        return Wn(n.children, o, i, t);
      case Ga:
        (s = 8), (o |= 8);
        break;
      case Ml:
        return (
          (e = ot(12, n, t, o | 2)), (e.elementType = Ml), (e.lanes = i), e
        );
      case Ll:
        return (e = ot(13, n, t, o)), (e.elementType = Ll), (e.lanes = i), e;
      case Il:
        return (e = ot(19, n, t, o)), (e.elementType = Il), (e.lanes = i), e;
      case bf:
        return Os(n, o, i, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case xf:
              s = 10;
              break e;
            case wf:
              s = 9;
              break e;
            case qa:
              s = 11;
              break e;
            case Xa:
              s = 14;
              break e;
            case rn:
              (s = 16), (r = null);
              break e;
          }
        throw Error(j(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = ot(s, n, t, o)), (t.elementType = e), (t.type = r), (t.lanes = i), t
  );
}
function Wn(e, t, n, r) {
  return (e = ot(7, e, r, t)), (e.lanes = n), e;
}
function Os(e, t, n, r) {
  return (
    (e = ot(22, e, r, t)),
    (e.elementType = bf),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function Cl(e, t, n) {
  return (e = ot(6, e, null, t)), (e.lanes = n), e;
}
function kl(e, t, n) {
  return (
    (t = ot(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Cv(e, t, n, r, o) {
  (this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = il(0)),
    (this.expirationTimes = il(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = il(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = o),
    (this.mutableSourceEagerHydrationData = null);
}
function _u(e, t, n, r, o, i, s, l, a) {
  return (
    (e = new Cv(e, t, n, l, a)),
    t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
    (i = ot(3, null, null, t)),
    (e.current = i),
    (i.stateNode = e),
    (i.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    mu(i),
    e
  );
}
function kv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: sr,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function fh(e) {
  if (!e) return kn;
  e = e._reactInternals;
  e: {
    if (Jn(e) !== e || e.tag !== 1) throw Error(j(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if ($e(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(j(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if ($e(n)) return fp(e, n, t);
  }
  return t;
}
function ph(e, t, n, r, o, i, s, l, a) {
  return (
    (e = _u(n, r, !0, e, o, i, s, l, a)),
    (e.context = fh(null)),
    (n = e.current),
    (r = Me()),
    (o = Sn(n)),
    (i = $t(r, o)),
    (i.callback = t ?? null),
    wn(n, i, o),
    (e.current.lanes = o),
    Ko(e, o, r),
    Ue(e, r),
    e
  );
}
function _s(e, t, n, r) {
  var o = t.current,
    i = Me(),
    s = Sn(o);
  return (
    (n = fh(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = $t(i, s)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = wn(o, t, s)),
    e !== null && (gt(e, o, s, i), Oi(e, o, s)),
    s
  );
}
function cs(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function dd(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Au(e, t) {
  dd(e, t), (e = e.alternate) && dd(e, t);
}
function Nv() {
  return null;
}
var hh =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function Mu(e) {
  this._internalRoot = e;
}
As.prototype.render = Mu.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(j(409));
  _s(e, t, null, null);
};
As.prototype.unmount = Mu.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Gn(function () {
      _s(null, e, null, null);
    }),
      (t[Bt] = null);
  }
};
function As(e) {
  this._internalRoot = e;
}
As.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Hf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < sn.length && t !== 0 && t < sn[n].priority; n++);
    sn.splice(n, 0, e), n === 0 && Kf(e);
  }
};
function Lu(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Ms(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function fd() {}
function Pv(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var i = r;
      r = function () {
        var u = cs(s);
        i.call(u);
      };
    }
    var s = ph(t, r, e, 0, null, !1, !1, "", fd);
    return (
      (e._reactRootContainer = s),
      (e[Bt] = s.current),
      Oo(e.nodeType === 8 ? e.parentNode : e),
      Gn(),
      s
    );
  }
  for (; (o = e.lastChild); ) e.removeChild(o);
  if (typeof r == "function") {
    var l = r;
    r = function () {
      var u = cs(a);
      l.call(u);
    };
  }
  var a = _u(e, 0, !1, null, null, !1, !1, "", fd);
  return (
    (e._reactRootContainer = a),
    (e[Bt] = a.current),
    Oo(e.nodeType === 8 ? e.parentNode : e),
    Gn(function () {
      _s(t, a, n, r);
    }),
    a
  );
}
function Ls(e, t, n, r, o) {
  var i = n._reactRootContainer;
  if (i) {
    var s = i;
    if (typeof o == "function") {
      var l = o;
      o = function () {
        var a = cs(s);
        l.call(a);
      };
    }
    _s(t, s, e, o);
  } else s = Pv(n, t, e, o, r);
  return cs(s);
}
Vf = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = co(t.pendingLanes);
        n !== 0 &&
          (eu(t, n | 1), Ue(t, pe()), !(q & 6) && ((Br = pe() + 500), _n()));
      }
      break;
    case 13:
      Gn(function () {
        var r = Vt(e, 1);
        if (r !== null) {
          var o = Me();
          gt(r, e, 1, o);
        }
      }),
        Au(e, 1);
  }
};
tu = function (e) {
  if (e.tag === 13) {
    var t = Vt(e, 134217728);
    if (t !== null) {
      var n = Me();
      gt(t, e, 134217728, n);
    }
    Au(e, 134217728);
  }
};
Wf = function (e) {
  if (e.tag === 13) {
    var t = Sn(e),
      n = Vt(e, t);
    if (n !== null) {
      var r = Me();
      gt(n, e, t, r);
    }
    Au(e, t);
  }
};
Hf = function () {
  return J;
};
Qf = function (e, t) {
  var n = J;
  try {
    return (J = e), t();
  } finally {
    J = n;
  }
};
Ql = function (e, t, n) {
  switch (t) {
    case "input":
      if ((Fl(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = ks(r);
            if (!o) throw Error(j(90));
            Ef(r), Fl(r, o);
          }
        }
      }
      break;
    case "textarea":
      kf(e, n);
      break;
    case "select":
      (t = n.value), t != null && yr(e, !!n.multiple, t, !1);
  }
};
_f = Tu;
Af = Gn;
var Tv = { usingClientEntryPoint: !1, Events: [Go, dr, ks, Rf, Of, Tu] },
  io = {
    findFiberByHostInstance: In,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  jv = {
    bundleType: io.bundleType,
    version: io.version,
    rendererPackageName: io.rendererPackageName,
    rendererConfig: io.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Kt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return (e = If(e)), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: io.findFiberByHostInstance || Nv,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var wi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!wi.isDisabled && wi.supportsFiber)
    try {
      (bs = wi.inject(jv)), (jt = wi);
    } catch {}
}
Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Tv;
Je.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Lu(t)) throw Error(j(200));
  return kv(e, t, null, n);
};
Je.createRoot = function (e, t) {
  if (!Lu(e)) throw Error(j(299));
  var n = !1,
    r = "",
    o = hh;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
    (t = _u(e, 1, !1, null, null, n, !1, r, o)),
    (e[Bt] = t.current),
    Oo(e.nodeType === 8 ? e.parentNode : e),
    new Mu(t)
  );
};
Je.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(j(188))
      : ((e = Object.keys(e).join(",")), Error(j(268, e)));
  return (e = If(t)), (e = e === null ? null : e.stateNode), e;
};
Je.flushSync = function (e) {
  return Gn(e);
};
Je.hydrate = function (e, t, n) {
  if (!Ms(t)) throw Error(j(200));
  return Ls(null, e, t, !0, n);
};
Je.hydrateRoot = function (e, t, n) {
  if (!Lu(e)) throw Error(j(405));
  var r = (n != null && n.hydratedSources) || null,
    o = !1,
    i = "",
    s = hh;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (o = !0),
      n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    (t = ph(t, null, e, 1, n ?? null, o, !1, i, s)),
    (e[Bt] = t.current),
    Oo(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      (n = r[e]),
        (o = n._getVersion),
        (o = o(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, o])
          : t.mutableSourceEagerHydrationData.push(n, o);
  return new As(t);
};
Je.render = function (e, t, n) {
  if (!Ms(t)) throw Error(j(200));
  return Ls(null, e, t, !1, n);
};
Je.unmountComponentAtNode = function (e) {
  if (!Ms(e)) throw Error(j(40));
  return e._reactRootContainer
    ? (Gn(function () {
        Ls(null, null, e, !1, function () {
          (e._reactRootContainer = null), (e[Bt] = null);
        });
      }),
      !0)
    : !1;
};
Je.unstable_batchedUpdates = Tu;
Je.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!Ms(n)) throw Error(j(200));
  if (e == null || e._reactInternals === void 0) throw Error(j(38));
  return Ls(e, t, n, !1, r);
};
Je.version = "18.3.1-next-f1338f8080-20240426";
function mh() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mh);
    } catch (e) {
      console.error(e);
    }
}
mh(), (mf.exports = Je);
var Xo = mf.exports;
const gh = nf(Xo);
var vh,
  pd = Xo;
(vh = pd.createRoot), pd.hydrateRoot;
const Rv = 1,
  Ov = 1e6;
let Nl = 0;
function _v() {
  return (Nl = (Nl + 1) % Number.MAX_SAFE_INTEGER), Nl.toString();
}
const Pl = new Map(),
  hd = (e) => {
    if (Pl.has(e)) return;
    const t = setTimeout(() => {
      Pl.delete(e), So({ type: "REMOVE_TOAST", toastId: e });
    }, Ov);
    Pl.set(e, t);
  },
  Av = (e, t) => {
    switch (t.type) {
      case "ADD_TOAST":
        return { ...e, toasts: [t.toast, ...e.toasts].slice(0, Rv) };
      case "UPDATE_TOAST":
        return {
          ...e,
          toasts: e.toasts.map((n) =>
            n.id === t.toast.id ? { ...n, ...t.toast } : n
          ),
        };
      case "DISMISS_TOAST": {
        const { toastId: n } = t;
        return (
          n
            ? hd(n)
            : e.toasts.forEach((r) => {
                hd(r.id);
              }),
          {
            ...e,
            toasts: e.toasts.map((r) =>
              r.id === n || n === void 0 ? { ...r, open: !1 } : r
            ),
          }
        );
      }
      case "REMOVE_TOAST":
        return t.toastId === void 0
          ? { ...e, toasts: [] }
          : { ...e, toasts: e.toasts.filter((n) => n.id !== t.toastId) };
    }
  },
  zi = [];
let Fi = { toasts: [] };
function So(e) {
  (Fi = Av(Fi, e)),
    zi.forEach((t) => {
      t(Fi);
    });
}
function Mv({ ...e }) {
  const t = _v(),
    n = (o) => So({ type: "UPDATE_TOAST", toast: { ...o, id: t } }),
    r = () => So({ type: "DISMISS_TOAST", toastId: t });
  return (
    So({
      type: "ADD_TOAST",
      toast: {
        ...e,
        id: t,
        open: !0,
        onOpenChange: (o) => {
          o || r();
        },
      },
    }),
    { id: t, dismiss: r, update: n }
  );
}
function yh() {
  const [e, t] = w.useState(Fi);
  return (
    w.useEffect(
      () => (
        zi.push(t),
        () => {
          const n = zi.indexOf(t);
          n > -1 && zi.splice(n, 1);
        }
      ),
      [e]
    ),
    {
      ...e,
      toast: Mv,
      dismiss: (n) => So({ type: "DISMISS_TOAST", toastId: n }),
    }
  );
}
function ge(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return function (o) {
    if ((e == null || e(o), n === !1 || !o.defaultPrevented))
      return t == null ? void 0 : t(o);
  };
}
function Lv(e, t) {
  typeof e == "function" ? e(t) : e != null && (e.current = t);
}
function xh(...e) {
  return (t) => e.forEach((n) => Lv(n, t));
}
function yt(...e) {
  return w.useCallback(xh(...e), e);
}
function Iv(e, t = []) {
  let n = [];
  function r(i, s) {
    const l = w.createContext(s),
      a = n.length;
    n = [...n, s];
    function u(p) {
      const { scope: c, children: y, ...x } = p,
        v = (c == null ? void 0 : c[e][a]) || l,
        b = w.useMemo(() => x, Object.values(x));
      return d.jsx(v.Provider, { value: b, children: y });
    }
    function f(p, c) {
      const y = (c == null ? void 0 : c[e][a]) || l,
        x = w.useContext(y);
      if (x) return x;
      if (s !== void 0) return s;
      throw new Error(`\`${p}\` must be used within \`${i}\``);
    }
    return (u.displayName = i + "Provider"), [u, f];
  }
  const o = () => {
    const i = n.map((s) => w.createContext(s));
    return function (l) {
      const a = (l == null ? void 0 : l[e]) || i;
      return w.useMemo(() => ({ [`__scope${e}`]: { ...l, [e]: a } }), [l, a]);
    };
  };
  return (o.scopeName = e), [r, Dv(o, ...t)];
}
function Dv(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (i) {
      const s = r.reduce((l, { useScope: a, scopeName: u }) => {
        const p = a(i)[`__scope${u}`];
        return { ...l, ...p };
      }, {});
      return w.useMemo(() => ({ [`__scope${t.scopeName}`]: s }), [s]);
    };
  };
  return (n.scopeName = t.scopeName), n;
}
var ds = w.forwardRef((e, t) => {
  const { children: n, ...r } = e,
    o = w.Children.toArray(n),
    i = o.find(zv);
  if (i) {
    const s = i.props.children,
      l = o.map((a) =>
        a === i
          ? w.Children.count(s) > 1
            ? w.Children.only(null)
            : w.isValidElement(s)
            ? s.props.children
            : null
          : a
      );
    return d.jsx(ka, {
      ...r,
      ref: t,
      children: w.isValidElement(s) ? w.cloneElement(s, void 0, l) : null,
    });
  }
  return d.jsx(ka, { ...r, ref: t, children: n });
});
ds.displayName = "Slot";
var ka = w.forwardRef((e, t) => {
  const { children: n, ...r } = e;
  if (w.isValidElement(n)) {
    const o = $v(n);
    return w.cloneElement(n, { ...Fv(r, n.props), ref: t ? xh(t, o) : o });
  }
  return w.Children.count(n) > 1 ? w.Children.only(null) : null;
});
ka.displayName = "SlotClone";
var wh = ({ children: e }) => d.jsx(d.Fragment, { children: e });
function zv(e) {
  return w.isValidElement(e) && e.type === wh;
}
function Fv(e, t) {
  const n = { ...t };
  for (const r in t) {
    const o = e[r],
      i = t[r];
    /^on[A-Z]/.test(r)
      ? o && i
        ? (n[r] = (...l) => {
            i(...l), o(...l);
          })
        : o && (n[r] = o)
      : r === "style"
      ? (n[r] = { ...o, ...i })
      : r === "className" && (n[r] = [o, i].filter(Boolean).join(" "));
  }
  return { ...e, ...n };
}
function $v(e) {
  var r, o;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (o = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : o.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
function Uv(e) {
  const t = e + "CollectionProvider",
    [n, r] = Iv(t),
    [o, i] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
    s = (y) => {
      const { scope: x, children: v } = y,
        b = O.useRef(null),
        m = O.useRef(new Map()).current;
      return d.jsx(o, { scope: x, itemMap: m, collectionRef: b, children: v });
    };
  s.displayName = t;
  const l = e + "CollectionSlot",
    a = O.forwardRef((y, x) => {
      const { scope: v, children: b } = y,
        m = i(l, v),
        h = yt(x, m.collectionRef);
      return d.jsx(ds, { ref: h, children: b });
    });
  a.displayName = l;
  const u = e + "CollectionItemSlot",
    f = "data-radix-collection-item",
    p = O.forwardRef((y, x) => {
      const { scope: v, children: b, ...m } = y,
        h = O.useRef(null),
        g = yt(x, h),
        S = i(u, v);
      return (
        O.useEffect(
          () => (
            S.itemMap.set(h, { ref: h, ...m }), () => void S.itemMap.delete(h)
          )
        ),
        d.jsx(ds, { [f]: "", ref: g, children: b })
      );
    });
  p.displayName = u;
  function c(y) {
    const x = i(e + "CollectionConsumer", y);
    return O.useCallback(() => {
      const b = x.collectionRef.current;
      if (!b) return [];
      const m = Array.from(b.querySelectorAll(`[${f}]`));
      return Array.from(x.itemMap.values()).sort(
        (S, E) => m.indexOf(S.ref.current) - m.indexOf(E.ref.current)
      );
    }, [x.collectionRef, x.itemMap]);
  }
  return [{ Provider: s, Slot: a, ItemSlot: p }, c, r];
}
function bh(e, t = []) {
  let n = [];
  function r(i, s) {
    const l = w.createContext(s),
      a = n.length;
    n = [...n, s];
    const u = (p) => {
      var m;
      const { scope: c, children: y, ...x } = p,
        v = ((m = c == null ? void 0 : c[e]) == null ? void 0 : m[a]) || l,
        b = w.useMemo(() => x, Object.values(x));
      return d.jsx(v.Provider, { value: b, children: y });
    };
    u.displayName = i + "Provider";
    function f(p, c) {
      var v;
      const y = ((v = c == null ? void 0 : c[e]) == null ? void 0 : v[a]) || l,
        x = w.useContext(y);
      if (x) return x;
      if (s !== void 0) return s;
      throw new Error(`\`${p}\` must be used within \`${i}\``);
    }
    return [u, f];
  }
  const o = () => {
    const i = n.map((s) => w.createContext(s));
    return function (l) {
      const a = (l == null ? void 0 : l[e]) || i;
      return w.useMemo(() => ({ [`__scope${e}`]: { ...l, [e]: a } }), [l, a]);
    };
  };
  return (o.scopeName = e), [r, Bv(o, ...t)];
}
function Bv(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (i) {
      const s = r.reduce((l, { useScope: a, scopeName: u }) => {
        const p = a(i)[`__scope${u}`];
        return { ...l, ...p };
      }, {});
      return w.useMemo(() => ({ [`__scope${t.scopeName}`]: s }), [s]);
    };
  };
  return (n.scopeName = t.scopeName), n;
}
var Vv = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "span",
    "svg",
    "ul",
  ],
  Ve = Vv.reduce((e, t) => {
    const n = w.forwardRef((r, o) => {
      const { asChild: i, ...s } = r,
        l = i ? ds : t;
      return (
        typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        d.jsx(l, { ...s, ref: o })
      );
    });
    return (n.displayName = `Primitive.${t}`), { ...e, [t]: n };
  }, {});
function Sh(e, t) {
  e && Xo.flushSync(() => e.dispatchEvent(t));
}
function Ot(e) {
  const t = w.useRef(e);
  return (
    w.useEffect(() => {
      t.current = e;
    }),
    w.useMemo(
      () =>
        (...n) => {
          var r;
          return (r = t.current) == null ? void 0 : r.call(t, ...n);
        },
      []
    )
  );
}
function Wv(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Ot(e);
  w.useEffect(() => {
    const r = (o) => {
      o.key === "Escape" && n(o);
    };
    return (
      t.addEventListener("keydown", r, { capture: !0 }),
      () => t.removeEventListener("keydown", r, { capture: !0 })
    );
  }, [n, t]);
}
var Hv = "DismissableLayer",
  Na = "dismissableLayer.update",
  Qv = "dismissableLayer.pointerDownOutside",
  Kv = "dismissableLayer.focusOutside",
  md,
  Eh = w.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  Iu = w.forwardRef((e, t) => {
    const {
        disableOutsidePointerEvents: n = !1,
        onEscapeKeyDown: r,
        onPointerDownOutside: o,
        onFocusOutside: i,
        onInteractOutside: s,
        onDismiss: l,
        ...a
      } = e,
      u = w.useContext(Eh),
      [f, p] = w.useState(null),
      c =
        (f == null ? void 0 : f.ownerDocument) ??
        (globalThis == null ? void 0 : globalThis.document),
      [, y] = w.useState({}),
      x = yt(t, (N) => p(N)),
      v = Array.from(u.layers),
      [b] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1),
      m = v.indexOf(b),
      h = f ? v.indexOf(f) : -1,
      g = u.layersWithOutsidePointerEventsDisabled.size > 0,
      S = h >= m,
      E = Gv((N) => {
        const T = N.target,
          I = [...u.branches].some((_) => _.contains(T));
        !S ||
          I ||
          (o == null || o(N),
          s == null || s(N),
          N.defaultPrevented || l == null || l());
      }, c),
      k = qv((N) => {
        const T = N.target;
        [...u.branches].some((_) => _.contains(T)) ||
          (i == null || i(N),
          s == null || s(N),
          N.defaultPrevented || l == null || l());
      }, c);
    return (
      Wv((N) => {
        h === u.layers.size - 1 &&
          (r == null || r(N),
          !N.defaultPrevented && l && (N.preventDefault(), l()));
      }, c),
      w.useEffect(() => {
        if (f)
          return (
            n &&
              (u.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((md = c.body.style.pointerEvents),
                (c.body.style.pointerEvents = "none")),
              u.layersWithOutsidePointerEventsDisabled.add(f)),
            u.layers.add(f),
            gd(),
            () => {
              n &&
                u.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (c.body.style.pointerEvents = md);
            }
          );
      }, [f, c, n, u]),
      w.useEffect(
        () => () => {
          f &&
            (u.layers.delete(f),
            u.layersWithOutsidePointerEventsDisabled.delete(f),
            gd());
        },
        [f, u]
      ),
      w.useEffect(() => {
        const N = () => y({});
        return (
          document.addEventListener(Na, N),
          () => document.removeEventListener(Na, N)
        );
      }, []),
      d.jsx(Ve.div, {
        ...a,
        ref: x,
        style: {
          pointerEvents: g ? (S ? "auto" : "none") : void 0,
          ...e.style,
        },
        onFocusCapture: ge(e.onFocusCapture, k.onFocusCapture),
        onBlurCapture: ge(e.onBlurCapture, k.onBlurCapture),
        onPointerDownCapture: ge(
          e.onPointerDownCapture,
          E.onPointerDownCapture
        ),
      })
    );
  });
Iu.displayName = Hv;
var Yv = "DismissableLayerBranch",
  Ch = w.forwardRef((e, t) => {
    const n = w.useContext(Eh),
      r = w.useRef(null),
      o = yt(t, r);
    return (
      w.useEffect(() => {
        const i = r.current;
        if (i)
          return (
            n.branches.add(i),
            () => {
              n.branches.delete(i);
            }
          );
      }, [n.branches]),
      d.jsx(Ve.div, { ...e, ref: o })
    );
  });
Ch.displayName = Yv;
function Gv(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Ot(e),
    r = w.useRef(!1),
    o = w.useRef(() => {});
  return (
    w.useEffect(() => {
      const i = (l) => {
          if (l.target && !r.current) {
            let a = function () {
              kh(Qv, n, u, { discrete: !0 });
            };
            const u = { originalEvent: l };
            l.pointerType === "touch"
              ? (t.removeEventListener("click", o.current),
                (o.current = a),
                t.addEventListener("click", o.current, { once: !0 }))
              : a();
          } else t.removeEventListener("click", o.current);
          r.current = !1;
        },
        s = window.setTimeout(() => {
          t.addEventListener("pointerdown", i);
        }, 0);
      return () => {
        window.clearTimeout(s),
          t.removeEventListener("pointerdown", i),
          t.removeEventListener("click", o.current);
      };
    }, [t, n]),
    { onPointerDownCapture: () => (r.current = !0) }
  );
}
function qv(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Ot(e),
    r = w.useRef(!1);
  return (
    w.useEffect(() => {
      const o = (i) => {
        i.target &&
          !r.current &&
          kh(Kv, n, { originalEvent: i }, { discrete: !1 });
      };
      return (
        t.addEventListener("focusin", o),
        () => t.removeEventListener("focusin", o)
      );
    }, [t, n]),
    {
      onFocusCapture: () => (r.current = !0),
      onBlurCapture: () => (r.current = !1),
    }
  );
}
function gd() {
  const e = new CustomEvent(Na);
  document.dispatchEvent(e);
}
function kh(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target,
    i = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }),
    r ? Sh(o, i) : o.dispatchEvent(i);
}
var Xv = Iu,
  Zv = Ch,
  qn = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {},
  Jv = "Portal",
  Nh = w.forwardRef((e, t) => {
    var l;
    const { container: n, ...r } = e,
      [o, i] = w.useState(!1);
    qn(() => i(!0), []);
    const s =
      n ||
      (o &&
        ((l = globalThis == null ? void 0 : globalThis.document) == null
          ? void 0
          : l.body));
    return s ? gh.createPortal(d.jsx(Ve.div, { ...r, ref: t }), s) : null;
  });
Nh.displayName = Jv;
function ey(e, t) {
  return w.useReducer((n, r) => t[n][r] ?? n, e);
}
var Du = (e) => {
  const { present: t, children: n } = e,
    r = ty(t),
    o =
      typeof n == "function" ? n({ present: r.isPresent }) : w.Children.only(n),
    i = yt(r.ref, ny(o));
  return typeof n == "function" || r.isPresent
    ? w.cloneElement(o, { ref: i })
    : null;
};
Du.displayName = "Presence";
function ty(e) {
  const [t, n] = w.useState(),
    r = w.useRef({}),
    o = w.useRef(e),
    i = w.useRef("none"),
    s = e ? "mounted" : "unmounted",
    [l, a] = ey(s, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    w.useEffect(() => {
      const u = bi(r.current);
      i.current = l === "mounted" ? u : "none";
    }, [l]),
    qn(() => {
      const u = r.current,
        f = o.current;
      if (f !== e) {
        const c = i.current,
          y = bi(u);
        e
          ? a("MOUNT")
          : y === "none" || (u == null ? void 0 : u.display) === "none"
          ? a("UNMOUNT")
          : a(f && c !== y ? "ANIMATION_OUT" : "UNMOUNT"),
          (o.current = e);
      }
    }, [e, a]),
    qn(() => {
      if (t) {
        let u;
        const f = t.ownerDocument.defaultView ?? window,
          p = (y) => {
            const v = bi(r.current).includes(y.animationName);
            if (y.target === t && v && (a("ANIMATION_END"), !o.current)) {
              const b = t.style.animationFillMode;
              (t.style.animationFillMode = "forwards"),
                (u = f.setTimeout(() => {
                  t.style.animationFillMode === "forwards" &&
                    (t.style.animationFillMode = b);
                }));
            }
          },
          c = (y) => {
            y.target === t && (i.current = bi(r.current));
          };
        return (
          t.addEventListener("animationstart", c),
          t.addEventListener("animationcancel", p),
          t.addEventListener("animationend", p),
          () => {
            f.clearTimeout(u),
              t.removeEventListener("animationstart", c),
              t.removeEventListener("animationcancel", p),
              t.removeEventListener("animationend", p);
          }
        );
      } else a("ANIMATION_END");
    }, [t, a]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(l),
      ref: w.useCallback((u) => {
        u && (r.current = getComputedStyle(u)), n(u);
      }, []),
    }
  );
}
function bi(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
function ny(e) {
  var r, o;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (o = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : o.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
function ry({ prop: e, defaultProp: t, onChange: n = () => {} }) {
  const [r, o] = oy({ defaultProp: t, onChange: n }),
    i = e !== void 0,
    s = i ? e : r,
    l = Ot(n),
    a = w.useCallback(
      (u) => {
        if (i) {
          const p = typeof u == "function" ? u(e) : u;
          p !== e && l(p);
        } else o(u);
      },
      [i, e, o, l]
    );
  return [s, a];
}
function oy({ defaultProp: e, onChange: t }) {
  const n = w.useState(e),
    [r] = n,
    o = w.useRef(r),
    i = Ot(t);
  return (
    w.useEffect(() => {
      o.current !== r && (i(r), (o.current = r));
    }, [r, o, i]),
    n
  );
}
var iy = "VisuallyHidden",
  Is = w.forwardRef((e, t) =>
    d.jsx(Ve.span, {
      ...e,
      ref: t,
      style: {
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal",
        ...e.style,
      },
    })
  );
Is.displayName = iy;
var sy = Is,
  zu = "ToastProvider",
  [Fu, ly, ay] = Uv("Toast"),
  [Ph, G2] = bh("Toast", [ay]),
  [uy, Ds] = Ph(zu),
  Th = (e) => {
    const {
        __scopeToast: t,
        label: n = "Notification",
        duration: r = 5e3,
        swipeDirection: o = "right",
        swipeThreshold: i = 50,
        children: s,
      } = e,
      [l, a] = w.useState(null),
      [u, f] = w.useState(0),
      p = w.useRef(!1),
      c = w.useRef(!1);
    return (
      n.trim() ||
        console.error(
          `Invalid prop \`label\` supplied to \`${zu}\`. Expected non-empty \`string\`.`
        ),
      d.jsx(Fu.Provider, {
        scope: t,
        children: d.jsx(uy, {
          scope: t,
          label: n,
          duration: r,
          swipeDirection: o,
          swipeThreshold: i,
          toastCount: u,
          viewport: l,
          onViewportChange: a,
          onToastAdd: w.useCallback(() => f((y) => y + 1), []),
          onToastRemove: w.useCallback(() => f((y) => y - 1), []),
          isFocusedToastEscapeKeyDownRef: p,
          isClosePausedRef: c,
          children: s,
        }),
      })
    );
  };
Th.displayName = zu;
var jh = "ToastViewport",
  cy = ["F8"],
  Pa = "toast.viewportPause",
  Ta = "toast.viewportResume",
  Rh = w.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        hotkey: r = cy,
        label: o = "Notifications ({hotkey})",
        ...i
      } = e,
      s = Ds(jh, n),
      l = ly(n),
      a = w.useRef(null),
      u = w.useRef(null),
      f = w.useRef(null),
      p = w.useRef(null),
      c = yt(t, p, s.onViewportChange),
      y = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      x = s.toastCount > 0;
    w.useEffect(() => {
      const b = (m) => {
        var g;
        r.length !== 0 &&
          r.every((S) => m[S] || m.code === S) &&
          ((g = p.current) == null || g.focus());
      };
      return (
        document.addEventListener("keydown", b),
        () => document.removeEventListener("keydown", b)
      );
    }, [r]),
      w.useEffect(() => {
        const b = a.current,
          m = p.current;
        if (x && b && m) {
          const h = () => {
              if (!s.isClosePausedRef.current) {
                const k = new CustomEvent(Pa);
                m.dispatchEvent(k), (s.isClosePausedRef.current = !0);
              }
            },
            g = () => {
              if (s.isClosePausedRef.current) {
                const k = new CustomEvent(Ta);
                m.dispatchEvent(k), (s.isClosePausedRef.current = !1);
              }
            },
            S = (k) => {
              !b.contains(k.relatedTarget) && g();
            },
            E = () => {
              b.contains(document.activeElement) || g();
            };
          return (
            b.addEventListener("focusin", h),
            b.addEventListener("focusout", S),
            b.addEventListener("pointermove", h),
            b.addEventListener("pointerleave", E),
            window.addEventListener("blur", h),
            window.addEventListener("focus", g),
            () => {
              b.removeEventListener("focusin", h),
                b.removeEventListener("focusout", S),
                b.removeEventListener("pointermove", h),
                b.removeEventListener("pointerleave", E),
                window.removeEventListener("blur", h),
                window.removeEventListener("focus", g);
            }
          );
        }
      }, [x, s.isClosePausedRef]);
    const v = w.useCallback(
      ({ tabbingDirection: b }) => {
        const h = l().map((g) => {
          const S = g.ref.current,
            E = [S, ...Ey(S)];
          return b === "forwards" ? E : E.reverse();
        });
        return (b === "forwards" ? h.reverse() : h).flat();
      },
      [l]
    );
    return (
      w.useEffect(() => {
        const b = p.current;
        if (b) {
          const m = (h) => {
            var E, k, N;
            const g = h.altKey || h.ctrlKey || h.metaKey;
            if (h.key === "Tab" && !g) {
              const T = document.activeElement,
                I = h.shiftKey;
              if (h.target === b && I) {
                (E = u.current) == null || E.focus();
                return;
              }
              const D = v({ tabbingDirection: I ? "backwards" : "forwards" }),
                H = D.findIndex((A) => A === T);
              Tl(D.slice(H + 1))
                ? h.preventDefault()
                : I
                ? (k = u.current) == null || k.focus()
                : (N = f.current) == null || N.focus();
            }
          };
          return (
            b.addEventListener("keydown", m),
            () => b.removeEventListener("keydown", m)
          );
        }
      }, [l, v]),
      d.jsxs(Zv, {
        ref: a,
        role: "region",
        "aria-label": o.replace("{hotkey}", y),
        tabIndex: -1,
        style: { pointerEvents: x ? void 0 : "none" },
        children: [
          x &&
            d.jsx(ja, {
              ref: u,
              onFocusFromOutsideViewport: () => {
                const b = v({ tabbingDirection: "forwards" });
                Tl(b);
              },
            }),
          d.jsx(Fu.Slot, {
            scope: n,
            children: d.jsx(Ve.ol, { tabIndex: -1, ...i, ref: c }),
          }),
          x &&
            d.jsx(ja, {
              ref: f,
              onFocusFromOutsideViewport: () => {
                const b = v({ tabbingDirection: "backwards" });
                Tl(b);
              },
            }),
        ],
      })
    );
  });
Rh.displayName = jh;
var Oh = "ToastFocusProxy",
  ja = w.forwardRef((e, t) => {
    const { __scopeToast: n, onFocusFromOutsideViewport: r, ...o } = e,
      i = Ds(Oh, n);
    return d.jsx(Is, {
      "aria-hidden": !0,
      tabIndex: 0,
      ...o,
      ref: t,
      style: { position: "fixed" },
      onFocus: (s) => {
        var u;
        const l = s.relatedTarget;
        !((u = i.viewport) != null && u.contains(l)) && r();
      },
    });
  });
ja.displayName = Oh;
var zs = "Toast",
  dy = "toast.swipeStart",
  fy = "toast.swipeMove",
  py = "toast.swipeCancel",
  hy = "toast.swipeEnd",
  _h = w.forwardRef((e, t) => {
    const { forceMount: n, open: r, defaultOpen: o, onOpenChange: i, ...s } = e,
      [l = !0, a] = ry({ prop: r, defaultProp: o, onChange: i });
    return d.jsx(Du, {
      present: n || l,
      children: d.jsx(vy, {
        open: l,
        ...s,
        ref: t,
        onClose: () => a(!1),
        onPause: Ot(e.onPause),
        onResume: Ot(e.onResume),
        onSwipeStart: ge(e.onSwipeStart, (u) => {
          u.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: ge(e.onSwipeMove, (u) => {
          const { x: f, y: p } = u.detail.delta;
          u.currentTarget.setAttribute("data-swipe", "move"),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-x",
              `${f}px`
            ),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-y",
              `${p}px`
            );
        }),
        onSwipeCancel: ge(e.onSwipeCancel, (u) => {
          u.currentTarget.setAttribute("data-swipe", "cancel"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y");
        }),
        onSwipeEnd: ge(e.onSwipeEnd, (u) => {
          const { x: f, y: p } = u.detail.delta;
          u.currentTarget.setAttribute("data-swipe", "end"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-x",
              `${f}px`
            ),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-y",
              `${p}px`
            ),
            a(!1);
        }),
      }),
    });
  });
_h.displayName = zs;
var [my, gy] = Ph(zs, { onClose() {} }),
  vy = w.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        type: r = "foreground",
        duration: o,
        open: i,
        onClose: s,
        onEscapeKeyDown: l,
        onPause: a,
        onResume: u,
        onSwipeStart: f,
        onSwipeMove: p,
        onSwipeCancel: c,
        onSwipeEnd: y,
        ...x
      } = e,
      v = Ds(zs, n),
      [b, m] = w.useState(null),
      h = yt(t, (A) => m(A)),
      g = w.useRef(null),
      S = w.useRef(null),
      E = o || v.duration,
      k = w.useRef(0),
      N = w.useRef(E),
      T = w.useRef(0),
      { onToastAdd: I, onToastRemove: _ } = v,
      $ = Ot(() => {
        var Q;
        (b == null ? void 0 : b.contains(document.activeElement)) &&
          ((Q = v.viewport) == null || Q.focus()),
          s();
      }),
      D = w.useCallback(
        (A) => {
          !A ||
            A === 1 / 0 ||
            (window.clearTimeout(T.current),
            (k.current = new Date().getTime()),
            (T.current = window.setTimeout($, A)));
        },
        [$]
      );
    w.useEffect(() => {
      const A = v.viewport;
      if (A) {
        const Q = () => {
            D(N.current), u == null || u();
          },
          U = () => {
            const K = new Date().getTime() - k.current;
            (N.current = N.current - K),
              window.clearTimeout(T.current),
              a == null || a();
          };
        return (
          A.addEventListener(Pa, U),
          A.addEventListener(Ta, Q),
          () => {
            A.removeEventListener(Pa, U), A.removeEventListener(Ta, Q);
          }
        );
      }
    }, [v.viewport, E, a, u, D]),
      w.useEffect(() => {
        i && !v.isClosePausedRef.current && D(E);
      }, [i, E, v.isClosePausedRef, D]),
      w.useEffect(() => (I(), () => _()), [I, _]);
    const H = w.useMemo(() => (b ? Fh(b) : null), [b]);
    return v.viewport
      ? d.jsxs(d.Fragment, {
          children: [
            H &&
              d.jsx(yy, {
                __scopeToast: n,
                role: "status",
                "aria-live": r === "foreground" ? "assertive" : "polite",
                "aria-atomic": !0,
                children: H,
              }),
            d.jsx(my, {
              scope: n,
              onClose: $,
              children: Xo.createPortal(
                d.jsx(Fu.ItemSlot, {
                  scope: n,
                  children: d.jsx(Xv, {
                    asChild: !0,
                    onEscapeKeyDown: ge(l, () => {
                      v.isFocusedToastEscapeKeyDownRef.current || $(),
                        (v.isFocusedToastEscapeKeyDownRef.current = !1);
                    }),
                    children: d.jsx(Ve.li, {
                      role: "status",
                      "aria-live": "off",
                      "aria-atomic": !0,
                      tabIndex: 0,
                      "data-state": i ? "open" : "closed",
                      "data-swipe-direction": v.swipeDirection,
                      ...x,
                      ref: h,
                      style: {
                        userSelect: "none",
                        touchAction: "none",
                        ...e.style,
                      },
                      onKeyDown: ge(e.onKeyDown, (A) => {
                        A.key === "Escape" &&
                          (l == null || l(A.nativeEvent),
                          A.nativeEvent.defaultPrevented ||
                            ((v.isFocusedToastEscapeKeyDownRef.current = !0),
                            $()));
                      }),
                      onPointerDown: ge(e.onPointerDown, (A) => {
                        A.button === 0 &&
                          (g.current = { x: A.clientX, y: A.clientY });
                      }),
                      onPointerMove: ge(e.onPointerMove, (A) => {
                        if (!g.current) return;
                        const Q = A.clientX - g.current.x,
                          U = A.clientY - g.current.y,
                          K = !!S.current,
                          C = ["left", "right"].includes(v.swipeDirection),
                          R = ["left", "up"].includes(v.swipeDirection)
                            ? Math.min
                            : Math.max,
                          z = C ? R(0, Q) : 0,
                          L = C ? 0 : R(0, U),
                          F = A.pointerType === "touch" ? 10 : 2,
                          G = { x: z, y: L },
                          le = { originalEvent: A, delta: G };
                        K
                          ? ((S.current = G), Si(fy, p, le, { discrete: !1 }))
                          : vd(G, v.swipeDirection, F)
                          ? ((S.current = G),
                            Si(dy, f, le, { discrete: !1 }),
                            A.target.setPointerCapture(A.pointerId))
                          : (Math.abs(Q) > F || Math.abs(U) > F) &&
                            (g.current = null);
                      }),
                      onPointerUp: ge(e.onPointerUp, (A) => {
                        const Q = S.current,
                          U = A.target;
                        if (
                          (U.hasPointerCapture(A.pointerId) &&
                            U.releasePointerCapture(A.pointerId),
                          (S.current = null),
                          (g.current = null),
                          Q)
                        ) {
                          const K = A.currentTarget,
                            C = { originalEvent: A, delta: Q };
                          vd(Q, v.swipeDirection, v.swipeThreshold)
                            ? Si(hy, y, C, { discrete: !0 })
                            : Si(py, c, C, { discrete: !0 }),
                            K.addEventListener(
                              "click",
                              (R) => R.preventDefault(),
                              { once: !0 }
                            );
                        }
                      }),
                    }),
                  }),
                }),
                v.viewport
              ),
            }),
          ],
        })
      : null;
  }),
  yy = (e) => {
    const { __scopeToast: t, children: n, ...r } = e,
      o = Ds(zs, t),
      [i, s] = w.useState(!1),
      [l, a] = w.useState(!1);
    return (
      by(() => s(!0)),
      w.useEffect(() => {
        const u = window.setTimeout(() => a(!0), 1e3);
        return () => window.clearTimeout(u);
      }, []),
      l
        ? null
        : d.jsx(Nh, {
            asChild: !0,
            children: d.jsx(Is, {
              ...r,
              children:
                i && d.jsxs(d.Fragment, { children: [o.label, " ", n] }),
            }),
          })
    );
  },
  xy = "ToastTitle",
  Ah = w.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e;
    return d.jsx(Ve.div, { ...r, ref: t });
  });
Ah.displayName = xy;
var wy = "ToastDescription",
  Mh = w.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e;
    return d.jsx(Ve.div, { ...r, ref: t });
  });
Mh.displayName = wy;
var Lh = "ToastAction",
  Ih = w.forwardRef((e, t) => {
    const { altText: n, ...r } = e;
    return n.trim()
      ? d.jsx(zh, {
          altText: n,
          asChild: !0,
          children: d.jsx($u, { ...r, ref: t }),
        })
      : (console.error(
          `Invalid prop \`altText\` supplied to \`${Lh}\`. Expected non-empty \`string\`.`
        ),
        null);
  });
Ih.displayName = Lh;
var Dh = "ToastClose",
  $u = w.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e,
      o = gy(Dh, n);
    return d.jsx(zh, {
      asChild: !0,
      children: d.jsx(Ve.button, {
        type: "button",
        ...r,
        ref: t,
        onClick: ge(e.onClick, o.onClose),
      }),
    });
  });
$u.displayName = Dh;
var zh = w.forwardRef((e, t) => {
  const { __scopeToast: n, altText: r, ...o } = e;
  return d.jsx(Ve.div, {
    "data-radix-toast-announce-exclude": "",
    "data-radix-toast-announce-alt": r || void 0,
    ...o,
    ref: t,
  });
});
function Fh(e) {
  const t = [];
  return (
    Array.from(e.childNodes).forEach((r) => {
      if (
        (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        Sy(r))
      ) {
        const o = r.ariaHidden || r.hidden || r.style.display === "none",
          i = r.dataset.radixToastAnnounceExclude === "";
        if (!o)
          if (i) {
            const s = r.dataset.radixToastAnnounceAlt;
            s && t.push(s);
          } else t.push(...Fh(r));
      }
    }),
    t
  );
}
function Si(e, t, n, { discrete: r }) {
  const o = n.originalEvent.currentTarget,
    i = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }),
    r ? Sh(o, i) : o.dispatchEvent(i);
}
var vd = (e, t, n = 0) => {
  const r = Math.abs(e.x),
    o = Math.abs(e.y),
    i = r > o;
  return t === "left" || t === "right" ? i && r > n : !i && o > n;
};
function by(e = () => {}) {
  const t = Ot(e);
  qn(() => {
    let n = 0,
      r = 0;
    return (
      (n = window.requestAnimationFrame(
        () => (r = window.requestAnimationFrame(t))
      )),
      () => {
        window.cancelAnimationFrame(n), window.cancelAnimationFrame(r);
      }
    );
  }, [t]);
}
function Sy(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function Ey(e) {
  const t = [],
    n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (r) => {
        const o = r.tagName === "INPUT" && r.type === "hidden";
        return r.disabled || r.hidden || o
          ? NodeFilter.FILTER_SKIP
          : r.tabIndex >= 0
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      },
    });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
function Tl(e) {
  const t = document.activeElement;
  return e.some((n) =>
    n === t ? !0 : (n.focus(), document.activeElement !== t)
  );
}
var Cy = Th,
  $h = Rh,
  Uh = _h,
  Bh = Ah,
  Vh = Mh,
  Wh = Ih,
  Hh = $u;
function Qh(e) {
  var t,
    n,
    r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++)
        e[t] && (n = Qh(e[t])) && (r && (r += " "), (r += n));
    } else for (n in e) e[n] && (r && (r += " "), (r += n));
  return r;
}
function Kh() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
    (e = arguments[n]) && (t = Qh(e)) && (r && (r += " "), (r += t));
  return r;
}
const yd = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
  xd = Kh,
  ky = (e, t) => (n) => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
      return xd(
        e,
        n == null ? void 0 : n.class,
        n == null ? void 0 : n.className
      );
    const { variants: o, defaultVariants: i } = t,
      s = Object.keys(o).map((u) => {
        const f = n == null ? void 0 : n[u],
          p = i == null ? void 0 : i[u];
        if (f === null) return null;
        const c = yd(f) || yd(p);
        return o[u][c];
      }),
      l =
        n &&
        Object.entries(n).reduce((u, f) => {
          let [p, c] = f;
          return c === void 0 || (u[p] = c), u;
        }, {}),
      a =
        t == null || (r = t.compoundVariants) === null || r === void 0
          ? void 0
          : r.reduce((u, f) => {
              let { class: p, className: c, ...y } = f;
              return Object.entries(y).every((x) => {
                let [v, b] = x;
                return Array.isArray(b)
                  ? b.includes({ ...i, ...l }[v])
                  : { ...i, ...l }[v] === b;
              })
                ? [...u, p, c]
                : u;
            }, []);
    return xd(
      e,
      s,
      a,
      n == null ? void 0 : n.class,
      n == null ? void 0 : n.className
    );
  };
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ny = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  Yh = (...e) =>
    e
      .filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Py = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ty = w.forwardRef(
  (
    {
      color: e = "currentColor",
      size: t = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: r,
      className: o = "",
      children: i,
      iconNode: s,
      ...l
    },
    a
  ) =>
    w.createElement(
      "svg",
      {
        ref: a,
        ...Py,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
        className: Yh("lucide", o),
        ...l,
      },
      [
        ...s.map(([u, f]) => w.createElement(u, f)),
        ...(Array.isArray(i) ? i : [i]),
      ]
    )
);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const we = (e, t) => {
  const n = w.forwardRef(({ className: r, ...o }, i) =>
    w.createElement(Ty, {
      ref: i,
      iconNode: t,
      className: Yh(`lucide-${Ny(e)}`, r),
      ...o,
    })
  );
  return (n.displayName = `${e}`), n;
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const jy = we("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fs = we("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ry = we("Award", [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv",
    },
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Oy = we("Brain", [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja",
    },
  ],
  [
    "path",
    {
      d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
      key: "ep3f8r",
    },
  ],
  ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
  ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _y = we("Cloud", [
  [
    "path",
    { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ay = we("Code", [
  ["polyline", { points: "16 18 22 12 16 6", key: "z7tu5w" }],
  ["polyline", { points: "8 6 2 12 8 18", key: "1eg1df" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Gh = we("Heart", [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const My = we("Mail", [
  [
    "rect",
    { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" },
  ],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ly = we("MapPin", [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z",
    },
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Iy = we("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Dy = we("Phone", [
  [
    "path",
    {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
      key: "foiqr5",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const zy = we("Send", [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3",
    },
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Fy = we("Settings", [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f",
    },
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $y = we("Smartphone", [
  [
    "rect",
    {
      width: "14",
      height: "20",
      x: "5",
      y: "2",
      rx: "2",
      ry: "2",
      key: "1yt0o3",
    },
  ],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Uy = we("Star", [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const By = we("Target", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Vy = we("Users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qh = we("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  Uu = "-",
  Wy = (e) => {
    const t = Qy(e),
      { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
    return {
      getClassGroupId: (s) => {
        const l = s.split(Uu);
        return l[0] === "" && l.length !== 1 && l.shift(), Xh(l, t) || Hy(s);
      },
      getConflictingClassGroupIds: (s, l) => {
        const a = n[s] || [];
        return l && r[s] ? [...a, ...r[s]] : a;
      },
    };
  },
  Xh = (e, t) => {
    var s;
    if (e.length === 0) return t.classGroupId;
    const n = e[0],
      r = t.nextPart.get(n),
      o = r ? Xh(e.slice(1), r) : void 0;
    if (o) return o;
    if (t.validators.length === 0) return;
    const i = e.join(Uu);
    return (s = t.validators.find(({ validator: l }) => l(i))) == null
      ? void 0
      : s.classGroupId;
  },
  wd = /^\[(.+)\]$/,
  Hy = (e) => {
    if (wd.test(e)) {
      const t = wd.exec(e)[1],
        n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
      if (n) return "arbitrary.." + n;
    }
  },
  Qy = (e) => {
    const { theme: t, prefix: n } = e,
      r = { nextPart: new Map(), validators: [] };
    return (
      Yy(Object.entries(e.classGroups), n).forEach(([i, s]) => {
        Ra(s, r, i, t);
      }),
      r
    );
  },
  Ra = (e, t, n, r) => {
    e.forEach((o) => {
      if (typeof o == "string") {
        const i = o === "" ? t : bd(t, o);
        i.classGroupId = n;
        return;
      }
      if (typeof o == "function") {
        if (Ky(o)) {
          Ra(o(r), t, n, r);
          return;
        }
        t.validators.push({ validator: o, classGroupId: n });
        return;
      }
      Object.entries(o).forEach(([i, s]) => {
        Ra(s, bd(t, i), n, r);
      });
    });
  },
  bd = (e, t) => {
    let n = e;
    return (
      t.split(Uu).forEach((r) => {
        n.nextPart.has(r) ||
          n.nextPart.set(r, { nextPart: new Map(), validators: [] }),
          (n = n.nextPart.get(r));
      }),
      n
    );
  },
  Ky = (e) => e.isThemeGetter,
  Yy = (e, t) =>
    t
      ? e.map(([n, r]) => {
          const o = r.map((i) =>
            typeof i == "string"
              ? t + i
              : typeof i == "object"
              ? Object.fromEntries(
                  Object.entries(i).map(([s, l]) => [t + s, l])
                )
              : i
          );
          return [n, o];
        })
      : e,
  Gy = (e) => {
    if (e < 1) return { get: () => {}, set: () => {} };
    let t = 0,
      n = new Map(),
      r = new Map();
    const o = (i, s) => {
      n.set(i, s), t++, t > e && ((t = 0), (r = n), (n = new Map()));
    };
    return {
      get(i) {
        let s = n.get(i);
        if (s !== void 0) return s;
        if ((s = r.get(i)) !== void 0) return o(i, s), s;
      },
      set(i, s) {
        n.has(i) ? n.set(i, s) : o(i, s);
      },
    };
  },
  Zh = "!",
  qy = (e) => {
    const { separator: t, experimentalParseClassName: n } = e,
      r = t.length === 1,
      o = t[0],
      i = t.length,
      s = (l) => {
        const a = [];
        let u = 0,
          f = 0,
          p;
        for (let b = 0; b < l.length; b++) {
          let m = l[b];
          if (u === 0) {
            if (m === o && (r || l.slice(b, b + i) === t)) {
              a.push(l.slice(f, b)), (f = b + i);
              continue;
            }
            if (m === "/") {
              p = b;
              continue;
            }
          }
          m === "[" ? u++ : m === "]" && u--;
        }
        const c = a.length === 0 ? l : l.substring(f),
          y = c.startsWith(Zh),
          x = y ? c.substring(1) : c,
          v = p && p > f ? p - f : void 0;
        return {
          modifiers: a,
          hasImportantModifier: y,
          baseClassName: x,
          maybePostfixModifierPosition: v,
        };
      };
    return n ? (l) => n({ className: l, parseClassName: s }) : s;
  },
  Xy = (e) => {
    if (e.length <= 1) return e;
    const t = [];
    let n = [];
    return (
      e.forEach((r) => {
        r[0] === "[" ? (t.push(...n.sort(), r), (n = [])) : n.push(r);
      }),
      t.push(...n.sort()),
      t
    );
  },
  Zy = (e) => ({ cache: Gy(e.cacheSize), parseClassName: qy(e), ...Wy(e) }),
  Jy = /\s+/,
  ex = (e, t) => {
    const {
        parseClassName: n,
        getClassGroupId: r,
        getConflictingClassGroupIds: o,
      } = t,
      i = [],
      s = e.trim().split(Jy);
    let l = "";
    for (let a = s.length - 1; a >= 0; a -= 1) {
      const u = s[a],
        {
          modifiers: f,
          hasImportantModifier: p,
          baseClassName: c,
          maybePostfixModifierPosition: y,
        } = n(u);
      let x = !!y,
        v = r(x ? c.substring(0, y) : c);
      if (!v) {
        if (!x) {
          l = u + (l.length > 0 ? " " + l : l);
          continue;
        }
        if (((v = r(c)), !v)) {
          l = u + (l.length > 0 ? " " + l : l);
          continue;
        }
        x = !1;
      }
      const b = Xy(f).join(":"),
        m = p ? b + Zh : b,
        h = m + v;
      if (i.includes(h)) continue;
      i.push(h);
      const g = o(v, x);
      for (let S = 0; S < g.length; ++S) {
        const E = g[S];
        i.push(m + E);
      }
      l = u + (l.length > 0 ? " " + l : l);
    }
    return l;
  };
function tx() {
  let e = 0,
    t,
    n,
    r = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (n = Jh(t)) && (r && (r += " "), (r += n));
  return r;
}
const Jh = (e) => {
  if (typeof e == "string") return e;
  let t,
    n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = Jh(e[r])) && (n && (n += " "), (n += t));
  return n;
};
function nx(e, ...t) {
  let n,
    r,
    o,
    i = s;
  function s(a) {
    const u = t.reduce((f, p) => p(f), e());
    return (n = Zy(u)), (r = n.cache.get), (o = n.cache.set), (i = l), l(a);
  }
  function l(a) {
    const u = r(a);
    if (u) return u;
    const f = ex(a, n);
    return o(a, f), f;
  }
  return function () {
    return i(tx.apply(null, arguments));
  };
}
const re = (e) => {
    const t = (n) => n[e] || [];
    return (t.isThemeGetter = !0), t;
  },
  em = /^\[(?:([a-z-]+):)?(.+)\]$/i,
  rx = /^\d+\/\d+$/,
  ox = new Set(["px", "full", "screen"]),
  ix = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  sx =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  lx = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
  ax = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  ux =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  Mt = (e) => Cr(e) || ox.has(e) || rx.test(e),
  en = (e) => Yr(e, "length", vx),
  Cr = (e) => !!e && !Number.isNaN(Number(e)),
  jl = (e) => Yr(e, "number", Cr),
  so = (e) => !!e && Number.isInteger(Number(e)),
  cx = (e) => e.endsWith("%") && Cr(e.slice(0, -1)),
  V = (e) => em.test(e),
  tn = (e) => ix.test(e),
  dx = new Set(["length", "size", "percentage"]),
  fx = (e) => Yr(e, dx, tm),
  px = (e) => Yr(e, "position", tm),
  hx = new Set(["image", "url"]),
  mx = (e) => Yr(e, hx, xx),
  gx = (e) => Yr(e, "", yx),
  lo = () => !0,
  Yr = (e, t, n) => {
    const r = em.exec(e);
    return r
      ? r[1]
        ? typeof t == "string"
          ? r[1] === t
          : t.has(r[1])
        : n(r[2])
      : !1;
  },
  vx = (e) => sx.test(e) && !lx.test(e),
  tm = () => !1,
  yx = (e) => ax.test(e),
  xx = (e) => ux.test(e),
  wx = () => {
    const e = re("colors"),
      t = re("spacing"),
      n = re("blur"),
      r = re("brightness"),
      o = re("borderColor"),
      i = re("borderRadius"),
      s = re("borderSpacing"),
      l = re("borderWidth"),
      a = re("contrast"),
      u = re("grayscale"),
      f = re("hueRotate"),
      p = re("invert"),
      c = re("gap"),
      y = re("gradientColorStops"),
      x = re("gradientColorStopPositions"),
      v = re("inset"),
      b = re("margin"),
      m = re("opacity"),
      h = re("padding"),
      g = re("saturate"),
      S = re("scale"),
      E = re("sepia"),
      k = re("skew"),
      N = re("space"),
      T = re("translate"),
      I = () => ["auto", "contain", "none"],
      _ = () => ["auto", "hidden", "clip", "visible", "scroll"],
      $ = () => ["auto", V, t],
      D = () => [V, t],
      H = () => ["", Mt, en],
      A = () => ["auto", Cr, V],
      Q = () => [
        "bottom",
        "center",
        "left",
        "left-bottom",
        "left-top",
        "right",
        "right-bottom",
        "right-top",
        "top",
      ],
      U = () => ["solid", "dashed", "dotted", "double", "none"],
      K = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      C = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
      ],
      R = () => ["", "0", V],
      z = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      L = () => [Cr, V];
    return {
      cacheSize: 500,
      separator: ":",
      theme: {
        colors: [lo],
        spacing: [Mt, en],
        blur: ["none", "", tn, V],
        brightness: L(),
        borderColor: [e],
        borderRadius: ["none", "", "full", tn, V],
        borderSpacing: D(),
        borderWidth: H(),
        contrast: L(),
        grayscale: R(),
        hueRotate: L(),
        invert: R(),
        gap: D(),
        gradientColorStops: [e],
        gradientColorStopPositions: [cx, en],
        inset: $(),
        margin: $(),
        opacity: L(),
        padding: D(),
        saturate: L(),
        scale: L(),
        sepia: R(),
        skew: L(),
        space: D(),
        translate: D(),
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", "video", V] }],
        container: ["container"],
        columns: [{ columns: [tn] }],
        "break-after": [{ "break-after": z() }],
        "break-before": [{ "break-before": z() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: [...Q(), V] }],
        overflow: [{ overflow: _() }],
        "overflow-x": [{ "overflow-x": _() }],
        "overflow-y": [{ "overflow-y": _() }],
        overscroll: [{ overscroll: I() }],
        "overscroll-x": [{ "overscroll-x": I() }],
        "overscroll-y": [{ "overscroll-y": I() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: [v] }],
        "inset-x": [{ "inset-x": [v] }],
        "inset-y": [{ "inset-y": [v] }],
        start: [{ start: [v] }],
        end: [{ end: [v] }],
        top: [{ top: [v] }],
        right: [{ right: [v] }],
        bottom: [{ bottom: [v] }],
        left: [{ left: [v] }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: ["auto", so, V] }],
        basis: [{ basis: $() }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }],
        flex: [{ flex: ["1", "auto", "initial", "none", V] }],
        grow: [{ grow: R() }],
        shrink: [{ shrink: R() }],
        order: [{ order: ["first", "last", "none", so, V] }],
        "grid-cols": [{ "grid-cols": [lo] }],
        "col-start-end": [{ col: ["auto", { span: ["full", so, V] }, V] }],
        "col-start": [{ "col-start": A() }],
        "col-end": [{ "col-end": A() }],
        "grid-rows": [{ "grid-rows": [lo] }],
        "row-start-end": [{ row: ["auto", { span: [so, V] }, V] }],
        "row-start": [{ "row-start": A() }],
        "row-end": [{ "row-end": A() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", V] }],
        "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", V] }],
        gap: [{ gap: [c] }],
        "gap-x": [{ "gap-x": [c] }],
        "gap-y": [{ "gap-y": [c] }],
        "justify-content": [{ justify: ["normal", ...C()] }],
        "justify-items": [
          { "justify-items": ["start", "end", "center", "stretch"] },
        ],
        "justify-self": [
          { "justify-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        "align-content": [{ content: ["normal", ...C(), "baseline"] }],
        "align-items": [
          { items: ["start", "end", "center", "baseline", "stretch"] },
        ],
        "align-self": [
          { self: ["auto", "start", "end", "center", "stretch", "baseline"] },
        ],
        "place-content": [{ "place-content": [...C(), "baseline"] }],
        "place-items": [
          { "place-items": ["start", "end", "center", "baseline", "stretch"] },
        ],
        "place-self": [
          { "place-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        p: [{ p: [h] }],
        px: [{ px: [h] }],
        py: [{ py: [h] }],
        ps: [{ ps: [h] }],
        pe: [{ pe: [h] }],
        pt: [{ pt: [h] }],
        pr: [{ pr: [h] }],
        pb: [{ pb: [h] }],
        pl: [{ pl: [h] }],
        m: [{ m: [b] }],
        mx: [{ mx: [b] }],
        my: [{ my: [b] }],
        ms: [{ ms: [b] }],
        me: [{ me: [b] }],
        mt: [{ mt: [b] }],
        mr: [{ mr: [b] }],
        mb: [{ mb: [b] }],
        ml: [{ ml: [b] }],
        "space-x": [{ "space-x": [N] }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": [N] }],
        "space-y-reverse": ["space-y-reverse"],
        w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", V, t] }],
        "min-w": [{ "min-w": [V, t, "min", "max", "fit"] }],
        "max-w": [
          {
            "max-w": [
              V,
              t,
              "none",
              "full",
              "min",
              "max",
              "fit",
              "prose",
              { screen: [tn] },
              tn,
            ],
          },
        ],
        h: [{ h: [V, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }],
        "min-h": [
          { "min-h": [V, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        "max-h": [
          { "max-h": [V, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        size: [{ size: [V, t, "auto", "min", "max", "fit"] }],
        "font-size": [{ text: ["base", tn, en] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [
          {
            font: [
              "thin",
              "extralight",
              "light",
              "normal",
              "medium",
              "semibold",
              "bold",
              "extrabold",
              "black",
              jl,
            ],
          },
        ],
        "font-family": [{ font: [lo] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractons"],
        tracking: [
          {
            tracking: [
              "tighter",
              "tight",
              "normal",
              "wide",
              "wider",
              "widest",
              V,
            ],
          },
        ],
        "line-clamp": [{ "line-clamp": ["none", Cr, jl] }],
        leading: [
          {
            leading: [
              "none",
              "tight",
              "snug",
              "normal",
              "relaxed",
              "loose",
              Mt,
              V,
            ],
          },
        ],
        "list-image": [{ "list-image": ["none", V] }],
        "list-style-type": [{ list: ["none", "disc", "decimal", V] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "placeholder-color": [{ placeholder: [e] }],
        "placeholder-opacity": [{ "placeholder-opacity": [m] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "text-color": [{ text: [e] }],
        "text-opacity": [{ "text-opacity": [m] }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...U(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: ["auto", "from-font", Mt, en] },
        ],
        "underline-offset": [{ "underline-offset": ["auto", Mt, V] }],
        "text-decoration-color": [{ decoration: [e] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: D() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              V,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", V] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-opacity": [{ "bg-opacity": [m] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: [...Q(), px] }],
        "bg-repeat": [
          { bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] },
        ],
        "bg-size": [{ bg: ["auto", "cover", "contain", fx] }],
        "bg-image": [
          {
            bg: [
              "none",
              { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
              mx,
            ],
          },
        ],
        "bg-color": [{ bg: [e] }],
        "gradient-from-pos": [{ from: [x] }],
        "gradient-via-pos": [{ via: [x] }],
        "gradient-to-pos": [{ to: [x] }],
        "gradient-from": [{ from: [y] }],
        "gradient-via": [{ via: [y] }],
        "gradient-to": [{ to: [y] }],
        rounded: [{ rounded: [i] }],
        "rounded-s": [{ "rounded-s": [i] }],
        "rounded-e": [{ "rounded-e": [i] }],
        "rounded-t": [{ "rounded-t": [i] }],
        "rounded-r": [{ "rounded-r": [i] }],
        "rounded-b": [{ "rounded-b": [i] }],
        "rounded-l": [{ "rounded-l": [i] }],
        "rounded-ss": [{ "rounded-ss": [i] }],
        "rounded-se": [{ "rounded-se": [i] }],
        "rounded-ee": [{ "rounded-ee": [i] }],
        "rounded-es": [{ "rounded-es": [i] }],
        "rounded-tl": [{ "rounded-tl": [i] }],
        "rounded-tr": [{ "rounded-tr": [i] }],
        "rounded-br": [{ "rounded-br": [i] }],
        "rounded-bl": [{ "rounded-bl": [i] }],
        "border-w": [{ border: [l] }],
        "border-w-x": [{ "border-x": [l] }],
        "border-w-y": [{ "border-y": [l] }],
        "border-w-s": [{ "border-s": [l] }],
        "border-w-e": [{ "border-e": [l] }],
        "border-w-t": [{ "border-t": [l] }],
        "border-w-r": [{ "border-r": [l] }],
        "border-w-b": [{ "border-b": [l] }],
        "border-w-l": [{ "border-l": [l] }],
        "border-opacity": [{ "border-opacity": [m] }],
        "border-style": [{ border: [...U(), "hidden"] }],
        "divide-x": [{ "divide-x": [l] }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": [l] }],
        "divide-y-reverse": ["divide-y-reverse"],
        "divide-opacity": [{ "divide-opacity": [m] }],
        "divide-style": [{ divide: U() }],
        "border-color": [{ border: [o] }],
        "border-color-x": [{ "border-x": [o] }],
        "border-color-y": [{ "border-y": [o] }],
        "border-color-s": [{ "border-s": [o] }],
        "border-color-e": [{ "border-e": [o] }],
        "border-color-t": [{ "border-t": [o] }],
        "border-color-r": [{ "border-r": [o] }],
        "border-color-b": [{ "border-b": [o] }],
        "border-color-l": [{ "border-l": [o] }],
        "divide-color": [{ divide: [o] }],
        "outline-style": [{ outline: ["", ...U()] }],
        "outline-offset": [{ "outline-offset": [Mt, V] }],
        "outline-w": [{ outline: [Mt, en] }],
        "outline-color": [{ outline: [e] }],
        "ring-w": [{ ring: H() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: [e] }],
        "ring-opacity": [{ "ring-opacity": [m] }],
        "ring-offset-w": [{ "ring-offset": [Mt, en] }],
        "ring-offset-color": [{ "ring-offset": [e] }],
        shadow: [{ shadow: ["", "inner", "none", tn, gx] }],
        "shadow-color": [{ shadow: [lo] }],
        opacity: [{ opacity: [m] }],
        "mix-blend": [{ "mix-blend": [...K(), "plus-lighter", "plus-darker"] }],
        "bg-blend": [{ "bg-blend": K() }],
        filter: [{ filter: ["", "none"] }],
        blur: [{ blur: [n] }],
        brightness: [{ brightness: [r] }],
        contrast: [{ contrast: [a] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", tn, V] }],
        grayscale: [{ grayscale: [u] }],
        "hue-rotate": [{ "hue-rotate": [f] }],
        invert: [{ invert: [p] }],
        saturate: [{ saturate: [g] }],
        sepia: [{ sepia: [E] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none"] }],
        "backdrop-blur": [{ "backdrop-blur": [n] }],
        "backdrop-brightness": [{ "backdrop-brightness": [r] }],
        "backdrop-contrast": [{ "backdrop-contrast": [a] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [u] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [f] }],
        "backdrop-invert": [{ "backdrop-invert": [p] }],
        "backdrop-opacity": [{ "backdrop-opacity": [m] }],
        "backdrop-saturate": [{ "backdrop-saturate": [g] }],
        "backdrop-sepia": [{ "backdrop-sepia": [E] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": [s] }],
        "border-spacing-x": [{ "border-spacing-x": [s] }],
        "border-spacing-y": [{ "border-spacing-y": [s] }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "none",
              "all",
              "",
              "colors",
              "opacity",
              "shadow",
              "transform",
              V,
            ],
          },
        ],
        duration: [{ duration: L() }],
        ease: [{ ease: ["linear", "in", "out", "in-out", V] }],
        delay: [{ delay: L() }],
        animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", V] }],
        transform: [{ transform: ["", "gpu", "none"] }],
        scale: [{ scale: [S] }],
        "scale-x": [{ "scale-x": [S] }],
        "scale-y": [{ "scale-y": [S] }],
        rotate: [{ rotate: [so, V] }],
        "translate-x": [{ "translate-x": [T] }],
        "translate-y": [{ "translate-y": [T] }],
        "skew-x": [{ "skew-x": [k] }],
        "skew-y": [{ "skew-y": [k] }],
        "transform-origin": [
          {
            origin: [
              "center",
              "top",
              "top-right",
              "right",
              "bottom-right",
              "bottom",
              "bottom-left",
              "left",
              "top-left",
              V,
            ],
          },
        ],
        accent: [{ accent: ["auto", e] }],
        appearance: [{ appearance: ["none", "auto"] }],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              V,
            ],
          },
        ],
        "caret-color": [{ caret: [e] }],
        "pointer-events": [{ "pointer-events": ["none", "auto"] }],
        resize: [{ resize: ["none", "y", "x", ""] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": D() }],
        "scroll-mx": [{ "scroll-mx": D() }],
        "scroll-my": [{ "scroll-my": D() }],
        "scroll-ms": [{ "scroll-ms": D() }],
        "scroll-me": [{ "scroll-me": D() }],
        "scroll-mt": [{ "scroll-mt": D() }],
        "scroll-mr": [{ "scroll-mr": D() }],
        "scroll-mb": [{ "scroll-mb": D() }],
        "scroll-ml": [{ "scroll-ml": D() }],
        "scroll-p": [{ "scroll-p": D() }],
        "scroll-px": [{ "scroll-px": D() }],
        "scroll-py": [{ "scroll-py": D() }],
        "scroll-ps": [{ "scroll-ps": D() }],
        "scroll-pe": [{ "scroll-pe": D() }],
        "scroll-pt": [{ "scroll-pt": D() }],
        "scroll-pr": [{ "scroll-pr": D() }],
        "scroll-pb": [{ "scroll-pb": D() }],
        "scroll-pl": [{ "scroll-pl": D() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", V] },
        ],
        fill: [{ fill: [e, "none"] }],
        "stroke-w": [{ stroke: [Mt, en, jl] }],
        stroke: [{ stroke: [e, "none"] }],
        sr: ["sr-only", "not-sr-only"],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
    };
  },
  bx = nx(wx);
function er(...e) {
  return bx(Kh(e));
}
const Sx = Cy,
  nm = w.forwardRef(({ className: e, ...t }, n) =>
    d.jsx($h, {
      ref: n,
      className: er(
        "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        e
      ),
      ...t,
    })
  );
nm.displayName = $h.displayName;
const Ex = ky(
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
    {
      variants: {
        variant: {
          default: "border bg-background text-foreground",
          destructive:
            "destructive group border-destructive bg-destructive text-destructive-foreground",
        },
      },
      defaultVariants: { variant: "default" },
    }
  ),
  rm = w.forwardRef(({ className: e, variant: t, ...n }, r) =>
    d.jsx(Uh, { ref: r, className: er(Ex({ variant: t }), e), ...n })
  );
rm.displayName = Uh.displayName;
const Cx = w.forwardRef(({ className: e, ...t }, n) =>
  d.jsx(Wh, {
    ref: n,
    className: er(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      e
    ),
    ...t,
  })
);
Cx.displayName = Wh.displayName;
const om = w.forwardRef(({ className: e, ...t }, n) =>
  d.jsx(Hh, {
    ref: n,
    className: er(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      e
    ),
    "toast-close": "",
    ...t,
    children: d.jsx(qh, { className: "h-4 w-4" }),
  })
);
om.displayName = Hh.displayName;
const im = w.forwardRef(({ className: e, ...t }, n) =>
  d.jsx(Bh, { ref: n, className: er("text-sm font-semibold", e), ...t })
);
im.displayName = Bh.displayName;
const sm = w.forwardRef(({ className: e, ...t }, n) =>
  d.jsx(Vh, { ref: n, className: er("text-sm opacity-90", e), ...t })
);
sm.displayName = Vh.displayName;
function kx() {
  const { toasts: e } = yh();
  return d.jsxs(Sx, {
    children: [
      e.map(function ({ id: t, title: n, description: r, action: o, ...i }) {
        return d.jsxs(
          rm,
          {
            ...i,
            children: [
              d.jsxs("div", {
                className: "grid gap-1",
                children: [
                  n && d.jsx(im, { children: n }),
                  r && d.jsx(sm, { children: r }),
                ],
              }),
              o,
              d.jsx(om, {}),
            ],
          },
          t
        );
      }),
      d.jsx(nm, {}),
    ],
  });
}
var Sd = ["light", "dark"],
  Nx = "(prefers-color-scheme: dark)",
  Px = w.createContext(void 0),
  Tx = { setTheme: (e) => {}, themes: [] },
  jx = () => {
    var e;
    return (e = w.useContext(Px)) != null ? e : Tx;
  };
w.memo(
  ({
    forcedTheme: e,
    storageKey: t,
    attribute: n,
    enableSystem: r,
    enableColorScheme: o,
    defaultTheme: i,
    value: s,
    attrs: l,
    nonce: a,
  }) => {
    let u = i === "system",
      f =
        n === "class"
          ? `var d=document.documentElement,c=d.classList;${`c.remove(${l
              .map((x) => `'${x}'`)
              .join(",")})`};`
          : `var d=document.documentElement,n='${n}',s='setAttribute';`,
      p = o
        ? Sd.includes(i) && i
          ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${i}'`
          : "if(e==='light'||e==='dark')d.style.colorScheme=e"
        : "",
      c = (x, v = !1, b = !0) => {
        let m = s ? s[x] : x,
          h = v ? x + "|| ''" : `'${m}'`,
          g = "";
        return (
          o &&
            b &&
            !v &&
            Sd.includes(x) &&
            (g += `d.style.colorScheme = '${x}';`),
          n === "class"
            ? v || m
              ? (g += `c.add(${h})`)
              : (g += "null")
            : m && (g += `d[s](n,${h})`),
          g
        );
      },
      y = e
        ? `!function(){${f}${c(e)}}()`
        : r
        ? `!function(){try{${f}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${Nx}',m=window.matchMedia(t);if(m.media!==t||m.matches){${c(
            "dark"
          )}}else{${c("light")}}}else if(e){${
            s ? `var x=${JSON.stringify(s)};` : ""
          }${c(s ? "x[e]" : "e", !0)}}${
            u ? "" : "else{" + c(i, !1, !1) + "}"
          }${p}}catch(e){}}()`
        : `!function(){try{${f}var e=localStorage.getItem('${t}');if(e){${
            s ? `var x=${JSON.stringify(s)};` : ""
          }${c(s ? "x[e]" : "e", !0)}}else{${c(
            i,
            !1,
            !1
          )};}${p}}catch(t){}}();`;
    return w.createElement("script", {
      nonce: a,
      dangerouslySetInnerHTML: { __html: y },
    });
  }
);
var Rx = (e) => {
    switch (e) {
      case "success":
        return Ax;
      case "info":
        return Lx;
      case "warning":
        return Mx;
      case "error":
        return Ix;
      default:
        return null;
    }
  },
  Ox = Array(12).fill(0),
  _x = ({ visible: e }) =>
    O.createElement(
      "div",
      { className: "sonner-loading-wrapper", "data-visible": e },
      O.createElement(
        "div",
        { className: "sonner-spinner" },
        Ox.map((t, n) =>
          O.createElement("div", {
            className: "sonner-loading-bar",
            key: `spinner-bar-${n}`,
          })
        )
      )
    ),
  Ax = O.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    O.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    })
  ),
  Mx = O.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    O.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    })
  ),
  Lx = O.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    O.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    })
  ),
  Ix = O.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    O.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    })
  ),
  Dx = () => {
    let [e, t] = O.useState(document.hidden);
    return (
      O.useEffect(() => {
        let n = () => {
          t(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", n),
          () => window.removeEventListener("visibilitychange", n)
        );
      }, []),
      e
    );
  },
  Oa = 1,
  zx = class {
    constructor() {
      (this.subscribe = (e) => (
        this.subscribers.push(e),
        () => {
          let t = this.subscribers.indexOf(e);
          this.subscribers.splice(t, 1);
        }
      )),
        (this.publish = (e) => {
          this.subscribers.forEach((t) => t(e));
        }),
        (this.addToast = (e) => {
          this.publish(e), (this.toasts = [...this.toasts, e]);
        }),
        (this.create = (e) => {
          var t;
          let { message: n, ...r } = e,
            o =
              typeof (e == null ? void 0 : e.id) == "number" ||
              ((t = e.id) == null ? void 0 : t.length) > 0
                ? e.id
                : Oa++,
            i = this.toasts.find((l) => l.id === o),
            s = e.dismissible === void 0 ? !0 : e.dismissible;
          return (
            i
              ? (this.toasts = this.toasts.map((l) =>
                  l.id === o
                    ? (this.publish({ ...l, ...e, id: o, title: n }),
                      { ...l, ...e, id: o, dismissible: s, title: n })
                    : l
                ))
              : this.addToast({ title: n, ...r, dismissible: s, id: o }),
            o
          );
        }),
        (this.dismiss = (e) => (
          e ||
            this.toasts.forEach((t) => {
              this.subscribers.forEach((n) => n({ id: t.id, dismiss: !0 }));
            }),
          this.subscribers.forEach((t) => t({ id: e, dismiss: !0 })),
          e
        )),
        (this.message = (e, t) => this.create({ ...t, message: e })),
        (this.error = (e, t) =>
          this.create({ ...t, message: e, type: "error" })),
        (this.success = (e, t) =>
          this.create({ ...t, type: "success", message: e })),
        (this.info = (e, t) => this.create({ ...t, type: "info", message: e })),
        (this.warning = (e, t) =>
          this.create({ ...t, type: "warning", message: e })),
        (this.loading = (e, t) =>
          this.create({ ...t, type: "loading", message: e })),
        (this.promise = (e, t) => {
          if (!t) return;
          let n;
          t.loading !== void 0 &&
            (n = this.create({
              ...t,
              promise: e,
              type: "loading",
              message: t.loading,
              description:
                typeof t.description != "function" ? t.description : void 0,
            }));
          let r = e instanceof Promise ? e : e(),
            o = n !== void 0;
          return (
            r
              .then(async (i) => {
                if ($x(i) && !i.ok) {
                  o = !1;
                  let s =
                      typeof t.error == "function"
                        ? await t.error(`HTTP error! status: ${i.status}`)
                        : t.error,
                    l =
                      typeof t.description == "function"
                        ? await t.description(`HTTP error! status: ${i.status}`)
                        : t.description;
                  this.create({
                    id: n,
                    type: "error",
                    message: s,
                    description: l,
                  });
                } else if (t.success !== void 0) {
                  o = !1;
                  let s =
                      typeof t.success == "function"
                        ? await t.success(i)
                        : t.success,
                    l =
                      typeof t.description == "function"
                        ? await t.description(i)
                        : t.description;
                  this.create({
                    id: n,
                    type: "success",
                    message: s,
                    description: l,
                  });
                }
              })
              .catch(async (i) => {
                if (t.error !== void 0) {
                  o = !1;
                  let s =
                      typeof t.error == "function" ? await t.error(i) : t.error,
                    l =
                      typeof t.description == "function"
                        ? await t.description(i)
                        : t.description;
                  this.create({
                    id: n,
                    type: "error",
                    message: s,
                    description: l,
                  });
                }
              })
              .finally(() => {
                var i;
                o && (this.dismiss(n), (n = void 0)),
                  (i = t.finally) == null || i.call(t);
              }),
            n
          );
        }),
        (this.custom = (e, t) => {
          let n = (t == null ? void 0 : t.id) || Oa++;
          return this.create({ jsx: e(n), id: n, ...t }), n;
        }),
        (this.subscribers = []),
        (this.toasts = []);
    }
  },
  Qe = new zx(),
  Fx = (e, t) => {
    let n = (t == null ? void 0 : t.id) || Oa++;
    return Qe.addToast({ title: e, ...t, id: n }), n;
  },
  $x = (e) =>
    e &&
    typeof e == "object" &&
    "ok" in e &&
    typeof e.ok == "boolean" &&
    "status" in e &&
    typeof e.status == "number",
  Ux = Fx,
  Bx = () => Qe.toasts;
Object.assign(
  Ux,
  {
    success: Qe.success,
    info: Qe.info,
    warning: Qe.warning,
    error: Qe.error,
    custom: Qe.custom,
    message: Qe.message,
    promise: Qe.promise,
    dismiss: Qe.dismiss,
    loading: Qe.loading,
  },
  { getHistory: Bx }
);
function Vx(e, { insertAt: t } = {}) {
  if (typeof document > "u") return;
  let n = document.head || document.getElementsByTagName("head")[0],
    r = document.createElement("style");
  (r.type = "text/css"),
    t === "top" && n.firstChild
      ? n.insertBefore(r, n.firstChild)
      : n.appendChild(r),
    r.styleSheet
      ? (r.styleSheet.cssText = e)
      : r.appendChild(document.createTextNode(e));
}
Vx(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999}:where([data-sonner-toaster][data-x-position="right"]){right:max(var(--offset),env(safe-area-inset-right))}:where([data-sonner-toaster][data-x-position="left"]){left:max(var(--offset),env(safe-area-inset-left))}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:max(var(--offset),env(safe-area-inset-top))}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:max(var(--offset),env(safe-area-inset-bottom))}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;background:var(--gray1);color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:0;right:0;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount, 0px));transition:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation:swipe-out .2s ease-out forwards}@keyframes swipe-out{0%{transform:translateY(calc(var(--lift) * var(--offset) + var(--swipe-amount)));opacity:1}to{transform:translateY(calc(var(--lift) * var(--offset) + var(--swipe-amount) + var(--lift) * -100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;--mobile-offset: 16px;right:var(--mobile-offset);left:var(--mobile-offset);width:100%}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset)}[data-sonner-toaster][data-y-position=bottom]{bottom:20px}[data-sonner-toaster][data-y-position=top]{top:20px}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset);right:var(--mobile-offset);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function Ei(e) {
  return e.label !== void 0;
}
var Wx = 3,
  Hx = "32px",
  Qx = 4e3,
  Kx = 356,
  Yx = 14,
  Gx = 20,
  qx = 200;
function Xx(...e) {
  return e.filter(Boolean).join(" ");
}
var Zx = (e) => {
  var t, n, r, o, i, s, l, a, u, f;
  let {
      invert: p,
      toast: c,
      unstyled: y,
      interacting: x,
      setHeights: v,
      visibleToasts: b,
      heights: m,
      index: h,
      toasts: g,
      expanded: S,
      removeToast: E,
      defaultRichColors: k,
      closeButton: N,
      style: T,
      cancelButtonStyle: I,
      actionButtonStyle: _,
      className: $ = "",
      descriptionClassName: D = "",
      duration: H,
      position: A,
      gap: Q,
      loadingIcon: U,
      expandByDefault: K,
      classNames: C,
      icons: R,
      closeButtonAriaLabel: z = "Close toast",
      pauseWhenPageIsHidden: L,
      cn: F,
    } = e,
    [G, le] = O.useState(!1),
    [We, Z] = O.useState(!1),
    [at, Yt] = O.useState(!1),
    [Gt, qt] = O.useState(!1),
    [Jo, tr] = O.useState(0),
    [An, Xr] = O.useState(0),
    ei = O.useRef(null),
    Xt = O.useRef(null),
    Gs = h === 0,
    qs = h + 1 <= b,
    be = c.type,
    nr = c.dismissible !== !1,
    qm = c.className || "",
    Xm = c.descriptionClassName || "",
    ti = O.useMemo(
      () => m.findIndex((B) => B.toastId === c.id) || 0,
      [m, c.id]
    ),
    Zm = O.useMemo(() => {
      var B;
      return (B = c.closeButton) != null ? B : N;
    }, [c.closeButton, N]),
    Ju = O.useMemo(() => c.duration || H || Qx, [c.duration, H]),
    Xs = O.useRef(0),
    rr = O.useRef(0),
    ec = O.useRef(0),
    or = O.useRef(null),
    [tc, Jm] = A.split("-"),
    nc = O.useMemo(
      () => m.reduce((B, ne, ee) => (ee >= ti ? B : B + ne.height), 0),
      [m, ti]
    ),
    rc = Dx(),
    e0 = c.invert || p,
    Zs = be === "loading";
  (rr.current = O.useMemo(() => ti * Q + nc, [ti, nc])),
    O.useEffect(() => {
      le(!0);
    }, []),
    O.useLayoutEffect(() => {
      if (!G) return;
      let B = Xt.current,
        ne = B.style.height;
      B.style.height = "auto";
      let ee = B.getBoundingClientRect().height;
      (B.style.height = ne),
        Xr(ee),
        v((bt) =>
          bt.find((St) => St.toastId === c.id)
            ? bt.map((St) => (St.toastId === c.id ? { ...St, height: ee } : St))
            : [{ toastId: c.id, height: ee, position: c.position }, ...bt]
        );
    }, [G, c.title, c.description, v, c.id]);
  let Zt = O.useCallback(() => {
    Z(!0),
      tr(rr.current),
      v((B) => B.filter((ne) => ne.toastId !== c.id)),
      setTimeout(() => {
        E(c);
      }, qx);
  }, [c, E, v, rr]);
  O.useEffect(() => {
    if (
      (c.promise && be === "loading") ||
      c.duration === 1 / 0 ||
      c.type === "loading"
    )
      return;
    let B,
      ne = Ju;
    return (
      S || x || (L && rc)
        ? (() => {
            if (ec.current < Xs.current) {
              let ee = new Date().getTime() - Xs.current;
              ne = ne - ee;
            }
            ec.current = new Date().getTime();
          })()
        : ne !== 1 / 0 &&
          ((Xs.current = new Date().getTime()),
          (B = setTimeout(() => {
            var ee;
            (ee = c.onAutoClose) == null || ee.call(c, c), Zt();
          }, ne))),
      () => clearTimeout(B)
    );
  }, [S, x, K, c, Ju, Zt, c.promise, be, L, rc]),
    O.useEffect(() => {
      let B = Xt.current;
      if (B) {
        let ne = B.getBoundingClientRect().height;
        return (
          Xr(ne),
          v((ee) => [
            { toastId: c.id, height: ne, position: c.position },
            ...ee,
          ]),
          () => v((ee) => ee.filter((bt) => bt.toastId !== c.id))
        );
      }
    }, [v, c.id]),
    O.useEffect(() => {
      c.delete && Zt();
    }, [Zt, c.delete]);
  function t0() {
    return R != null && R.loading
      ? O.createElement(
          "div",
          { className: "sonner-loader", "data-visible": be === "loading" },
          R.loading
        )
      : U
      ? O.createElement(
          "div",
          { className: "sonner-loader", "data-visible": be === "loading" },
          U
        )
      : O.createElement(_x, { visible: be === "loading" });
  }
  return O.createElement(
    "li",
    {
      "aria-live": c.important ? "assertive" : "polite",
      "aria-atomic": "true",
      role: "status",
      tabIndex: 0,
      ref: Xt,
      className: F(
        $,
        qm,
        C == null ? void 0 : C.toast,
        (t = c == null ? void 0 : c.classNames) == null ? void 0 : t.toast,
        C == null ? void 0 : C.default,
        C == null ? void 0 : C[be],
        (n = c == null ? void 0 : c.classNames) == null ? void 0 : n[be]
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (r = c.richColors) != null ? r : k,
      "data-styled": !(c.jsx || c.unstyled || y),
      "data-mounted": G,
      "data-promise": !!c.promise,
      "data-removed": We,
      "data-visible": qs,
      "data-y-position": tc,
      "data-x-position": Jm,
      "data-index": h,
      "data-front": Gs,
      "data-swiping": at,
      "data-dismissible": nr,
      "data-type": be,
      "data-invert": e0,
      "data-swipe-out": Gt,
      "data-expanded": !!(S || (K && G)),
      style: {
        "--index": h,
        "--toasts-before": h,
        "--z-index": g.length - h,
        "--offset": `${We ? Jo : rr.current}px`,
        "--initial-height": K ? "auto" : `${An}px`,
        ...T,
        ...c.style,
      },
      onPointerDown: (B) => {
        Zs ||
          !nr ||
          ((ei.current = new Date()),
          tr(rr.current),
          B.target.setPointerCapture(B.pointerId),
          B.target.tagName !== "BUTTON" &&
            (Yt(!0), (or.current = { x: B.clientX, y: B.clientY })));
      },
      onPointerUp: () => {
        var B, ne, ee, bt;
        if (Gt || !nr) return;
        or.current = null;
        let St = Number(
            ((B = Xt.current) == null
              ? void 0
              : B.style.getPropertyValue("--swipe-amount").replace("px", "")) ||
              0
          ),
          ni =
            new Date().getTime() -
            ((ne = ei.current) == null ? void 0 : ne.getTime()),
          n0 = Math.abs(St) / ni;
        if (Math.abs(St) >= Gx || n0 > 0.11) {
          tr(rr.current),
            (ee = c.onDismiss) == null || ee.call(c, c),
            Zt(),
            qt(!0);
          return;
        }
        (bt = Xt.current) == null ||
          bt.style.setProperty("--swipe-amount", "0px"),
          Yt(!1);
      },
      onPointerMove: (B) => {
        var ne;
        if (!or.current || !nr) return;
        let ee = B.clientY - or.current.y,
          bt = B.clientX - or.current.x,
          St = (tc === "top" ? Math.min : Math.max)(0, ee),
          ni = B.pointerType === "touch" ? 10 : 2;
        Math.abs(St) > ni
          ? (ne = Xt.current) == null ||
            ne.style.setProperty("--swipe-amount", `${ee}px`)
          : Math.abs(bt) > ni && (or.current = null);
      },
    },
    Zm && !c.jsx
      ? O.createElement(
          "button",
          {
            "aria-label": z,
            "data-disabled": Zs,
            "data-close-button": !0,
            onClick:
              Zs || !nr
                ? () => {}
                : () => {
                    var B;
                    Zt(), (B = c.onDismiss) == null || B.call(c, c);
                  },
            className: F(
              C == null ? void 0 : C.closeButton,
              (o = c == null ? void 0 : c.classNames) == null
                ? void 0
                : o.closeButton
            ),
          },
          O.createElement(
            "svg",
            {
              xmlns: "http://www.w3.org/2000/svg",
              width: "12",
              height: "12",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.5",
              strokeLinecap: "round",
              strokeLinejoin: "round",
            },
            O.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
            O.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
          )
        )
      : null,
    c.jsx || O.isValidElement(c.title)
      ? c.jsx || c.title
      : O.createElement(
          O.Fragment,
          null,
          be || c.icon || c.promise
            ? O.createElement(
                "div",
                {
                  "data-icon": "",
                  className: F(
                    C == null ? void 0 : C.icon,
                    (i = c == null ? void 0 : c.classNames) == null
                      ? void 0
                      : i.icon
                  ),
                },
                c.promise || (c.type === "loading" && !c.icon)
                  ? c.icon || t0()
                  : null,
                c.type !== "loading"
                  ? c.icon || (R == null ? void 0 : R[be]) || Rx(be)
                  : null
              )
            : null,
          O.createElement(
            "div",
            {
              "data-content": "",
              className: F(
                C == null ? void 0 : C.content,
                (s = c == null ? void 0 : c.classNames) == null
                  ? void 0
                  : s.content
              ),
            },
            O.createElement(
              "div",
              {
                "data-title": "",
                className: F(
                  C == null ? void 0 : C.title,
                  (l = c == null ? void 0 : c.classNames) == null
                    ? void 0
                    : l.title
                ),
              },
              c.title
            ),
            c.description
              ? O.createElement(
                  "div",
                  {
                    "data-description": "",
                    className: F(
                      D,
                      Xm,
                      C == null ? void 0 : C.description,
                      (a = c == null ? void 0 : c.classNames) == null
                        ? void 0
                        : a.description
                    ),
                  },
                  c.description
                )
              : null
          ),
          O.isValidElement(c.cancel)
            ? c.cancel
            : c.cancel && Ei(c.cancel)
            ? O.createElement(
                "button",
                {
                  "data-button": !0,
                  "data-cancel": !0,
                  style: c.cancelButtonStyle || I,
                  onClick: (B) => {
                    var ne, ee;
                    Ei(c.cancel) &&
                      nr &&
                      ((ee = (ne = c.cancel).onClick) == null || ee.call(ne, B),
                      Zt());
                  },
                  className: F(
                    C == null ? void 0 : C.cancelButton,
                    (u = c == null ? void 0 : c.classNames) == null
                      ? void 0
                      : u.cancelButton
                  ),
                },
                c.cancel.label
              )
            : null,
          O.isValidElement(c.action)
            ? c.action
            : c.action && Ei(c.action)
            ? O.createElement(
                "button",
                {
                  "data-button": !0,
                  "data-action": !0,
                  style: c.actionButtonStyle || _,
                  onClick: (B) => {
                    var ne, ee;
                    Ei(c.action) &&
                      (B.defaultPrevented ||
                        ((ee = (ne = c.action).onClick) == null ||
                          ee.call(ne, B),
                        Zt()));
                  },
                  className: F(
                    C == null ? void 0 : C.actionButton,
                    (f = c == null ? void 0 : c.classNames) == null
                      ? void 0
                      : f.actionButton
                  ),
                },
                c.action.label
              )
            : null
        )
  );
};
function Ed() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  let e = document.documentElement.getAttribute("dir");
  return e === "auto" || !e
    ? window.getComputedStyle(document.documentElement).direction
    : e;
}
var Jx = (e) => {
  let {
      invert: t,
      position: n = "bottom-right",
      hotkey: r = ["altKey", "KeyT"],
      expand: o,
      closeButton: i,
      className: s,
      offset: l,
      theme: a = "light",
      richColors: u,
      duration: f,
      style: p,
      visibleToasts: c = Wx,
      toastOptions: y,
      dir: x = Ed(),
      gap: v = Yx,
      loadingIcon: b,
      icons: m,
      containerAriaLabel: h = "Notifications",
      pauseWhenPageIsHidden: g,
      cn: S = Xx,
    } = e,
    [E, k] = O.useState([]),
    N = O.useMemo(
      () =>
        Array.from(
          new Set(
            [n].concat(E.filter((L) => L.position).map((L) => L.position))
          )
        ),
      [E, n]
    ),
    [T, I] = O.useState([]),
    [_, $] = O.useState(!1),
    [D, H] = O.useState(!1),
    [A, Q] = O.useState(
      a !== "system"
        ? a
        : typeof window < "u" &&
          window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
    ),
    U = O.useRef(null),
    K = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
    C = O.useRef(null),
    R = O.useRef(!1),
    z = O.useCallback(
      (L) => {
        var F;
        ((F = E.find((G) => G.id === L.id)) != null && F.delete) ||
          Qe.dismiss(L.id),
          k((G) => G.filter(({ id: le }) => le !== L.id));
      },
      [E]
    );
  return (
    O.useEffect(
      () =>
        Qe.subscribe((L) => {
          if (L.dismiss) {
            k((F) => F.map((G) => (G.id === L.id ? { ...G, delete: !0 } : G)));
            return;
          }
          setTimeout(() => {
            gh.flushSync(() => {
              k((F) => {
                let G = F.findIndex((le) => le.id === L.id);
                return G !== -1
                  ? [...F.slice(0, G), { ...F[G], ...L }, ...F.slice(G + 1)]
                  : [L, ...F];
              });
            });
          });
        }),
      []
    ),
    O.useEffect(() => {
      if (a !== "system") {
        Q(a);
        return;
      }
      a === "system" &&
        (window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? Q("dark")
          : Q("light")),
        typeof window < "u" &&
          window
            .matchMedia("(prefers-color-scheme: dark)")
            .addEventListener("change", ({ matches: L }) => {
              Q(L ? "dark" : "light");
            });
    }, [a]),
    O.useEffect(() => {
      E.length <= 1 && $(!1);
    }, [E]),
    O.useEffect(() => {
      let L = (F) => {
        var G, le;
        r.every((We) => F[We] || F.code === We) &&
          ($(!0), (G = U.current) == null || G.focus()),
          F.code === "Escape" &&
            (document.activeElement === U.current ||
              ((le = U.current) != null &&
                le.contains(document.activeElement))) &&
            $(!1);
      };
      return (
        document.addEventListener("keydown", L),
        () => document.removeEventListener("keydown", L)
      );
    }, [r]),
    O.useEffect(() => {
      if (U.current)
        return () => {
          C.current &&
            (C.current.focus({ preventScroll: !0 }),
            (C.current = null),
            (R.current = !1));
        };
    }, [U.current]),
    E.length
      ? O.createElement(
          "section",
          { "aria-label": `${h} ${K}`, tabIndex: -1 },
          N.map((L, F) => {
            var G;
            let [le, We] = L.split("-");
            return O.createElement(
              "ol",
              {
                key: L,
                dir: x === "auto" ? Ed() : x,
                tabIndex: -1,
                ref: U,
                className: s,
                "data-sonner-toaster": !0,
                "data-theme": A,
                "data-y-position": le,
                "data-x-position": We,
                style: {
                  "--front-toast-height": `${
                    ((G = T[0]) == null ? void 0 : G.height) || 0
                  }px`,
                  "--offset": typeof l == "number" ? `${l}px` : l || Hx,
                  "--width": `${Kx}px`,
                  "--gap": `${v}px`,
                  ...p,
                },
                onBlur: (Z) => {
                  R.current &&
                    !Z.currentTarget.contains(Z.relatedTarget) &&
                    ((R.current = !1),
                    C.current &&
                      (C.current.focus({ preventScroll: !0 }),
                      (C.current = null)));
                },
                onFocus: (Z) => {
                  (Z.target instanceof HTMLElement &&
                    Z.target.dataset.dismissible === "false") ||
                    R.current ||
                    ((R.current = !0), (C.current = Z.relatedTarget));
                },
                onMouseEnter: () => $(!0),
                onMouseMove: () => $(!0),
                onMouseLeave: () => {
                  D || $(!1);
                },
                onPointerDown: (Z) => {
                  (Z.target instanceof HTMLElement &&
                    Z.target.dataset.dismissible === "false") ||
                    H(!0);
                },
                onPointerUp: () => H(!1),
              },
              E.filter((Z) => (!Z.position && F === 0) || Z.position === L).map(
                (Z, at) => {
                  var Yt, Gt;
                  return O.createElement(Zx, {
                    key: Z.id,
                    icons: m,
                    index: at,
                    toast: Z,
                    defaultRichColors: u,
                    duration:
                      (Yt = y == null ? void 0 : y.duration) != null ? Yt : f,
                    className: y == null ? void 0 : y.className,
                    descriptionClassName:
                      y == null ? void 0 : y.descriptionClassName,
                    invert: t,
                    visibleToasts: c,
                    closeButton:
                      (Gt = y == null ? void 0 : y.closeButton) != null
                        ? Gt
                        : i,
                    interacting: D,
                    position: L,
                    style: y == null ? void 0 : y.style,
                    unstyled: y == null ? void 0 : y.unstyled,
                    classNames: y == null ? void 0 : y.classNames,
                    cancelButtonStyle: y == null ? void 0 : y.cancelButtonStyle,
                    actionButtonStyle: y == null ? void 0 : y.actionButtonStyle,
                    removeToast: z,
                    toasts: E.filter((qt) => qt.position == Z.position),
                    heights: T.filter((qt) => qt.position == Z.position),
                    setHeights: I,
                    expandByDefault: o,
                    gap: v,
                    loadingIcon: b,
                    expanded: _,
                    pauseWhenPageIsHidden: g,
                    cn: S,
                  });
                }
              )
            );
          })
        )
      : null
  );
};
const e1 = ({ ...e }) => {
    const { theme: t = "system" } = jx();
    return d.jsx(Jx, {
      theme: t,
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      },
      ...e,
    });
  },
  t1 = ["top", "right", "bottom", "left"],
  Nn = Math.min,
  Ye = Math.max,
  ps = Math.round,
  Ci = Math.floor,
  Pn = (e) => ({ x: e, y: e }),
  n1 = { left: "right", right: "left", bottom: "top", top: "bottom" },
  r1 = { start: "end", end: "start" };
function _a(e, t, n) {
  return Ye(e, Nn(t, n));
}
function Ht(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Qt(e) {
  return e.split("-")[0];
}
function Gr(e) {
  return e.split("-")[1];
}
function Bu(e) {
  return e === "x" ? "y" : "x";
}
function Vu(e) {
  return e === "y" ? "height" : "width";
}
function Tn(e) {
  return ["top", "bottom"].includes(Qt(e)) ? "y" : "x";
}
function Wu(e) {
  return Bu(Tn(e));
}
function o1(e, t, n) {
  n === void 0 && (n = !1);
  const r = Gr(e),
    o = Wu(e),
    i = Vu(o);
  let s =
    o === "x"
      ? r === (n ? "end" : "start")
        ? "right"
        : "left"
      : r === "start"
      ? "bottom"
      : "top";
  return t.reference[i] > t.floating[i] && (s = hs(s)), [s, hs(s)];
}
function i1(e) {
  const t = hs(e);
  return [Aa(e), t, Aa(t)];
}
function Aa(e) {
  return e.replace(/start|end/g, (t) => r1[t]);
}
function s1(e, t, n) {
  const r = ["left", "right"],
    o = ["right", "left"],
    i = ["top", "bottom"],
    s = ["bottom", "top"];
  switch (e) {
    case "top":
    case "bottom":
      return n ? (t ? o : r) : t ? r : o;
    case "left":
    case "right":
      return t ? i : s;
    default:
      return [];
  }
}
function l1(e, t, n, r) {
  const o = Gr(e);
  let i = s1(Qt(e), n === "start", r);
  return (
    o && ((i = i.map((s) => s + "-" + o)), t && (i = i.concat(i.map(Aa)))), i
  );
}
function hs(e) {
  return e.replace(/left|right|bottom|top/g, (t) => n1[t]);
}
function a1(e) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...e };
}
function lm(e) {
  return typeof e != "number"
    ? a1(e)
    : { top: e, right: e, bottom: e, left: e };
}
function ms(e) {
  const { x: t, y: n, width: r, height: o } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n,
  };
}
function Cd(e, t, n) {
  let { reference: r, floating: o } = e;
  const i = Tn(t),
    s = Wu(t),
    l = Vu(s),
    a = Qt(t),
    u = i === "y",
    f = r.x + r.width / 2 - o.width / 2,
    p = r.y + r.height / 2 - o.height / 2,
    c = r[l] / 2 - o[l] / 2;
  let y;
  switch (a) {
    case "top":
      y = { x: f, y: r.y - o.height };
      break;
    case "bottom":
      y = { x: f, y: r.y + r.height };
      break;
    case "right":
      y = { x: r.x + r.width, y: p };
      break;
    case "left":
      y = { x: r.x - o.width, y: p };
      break;
    default:
      y = { x: r.x, y: r.y };
  }
  switch (Gr(t)) {
    case "start":
      y[s] -= c * (n && u ? -1 : 1);
      break;
    case "end":
      y[s] += c * (n && u ? -1 : 1);
      break;
  }
  return y;
}
const u1 = async (e, t, n) => {
  const {
      placement: r = "bottom",
      strategy: o = "absolute",
      middleware: i = [],
      platform: s,
    } = n,
    l = i.filter(Boolean),
    a = await (s.isRTL == null ? void 0 : s.isRTL(t));
  let u = await s.getElementRects({ reference: e, floating: t, strategy: o }),
    { x: f, y: p } = Cd(u, r, a),
    c = r,
    y = {},
    x = 0;
  for (let v = 0; v < l.length; v++) {
    const { name: b, fn: m } = l[v],
      {
        x: h,
        y: g,
        data: S,
        reset: E,
      } = await m({
        x: f,
        y: p,
        initialPlacement: r,
        placement: c,
        strategy: o,
        middlewareData: y,
        rects: u,
        platform: s,
        elements: { reference: e, floating: t },
      });
    (f = h ?? f),
      (p = g ?? p),
      (y = { ...y, [b]: { ...y[b], ...S } }),
      E &&
        x <= 50 &&
        (x++,
        typeof E == "object" &&
          (E.placement && (c = E.placement),
          E.rects &&
            (u =
              E.rects === !0
                ? await s.getElementRects({
                    reference: e,
                    floating: t,
                    strategy: o,
                  })
                : E.rects),
          ({ x: f, y: p } = Cd(u, c, a))),
        (v = -1));
  }
  return { x: f, y: p, placement: c, strategy: o, middlewareData: y };
};
async function $o(e, t) {
  var n;
  t === void 0 && (t = {});
  const { x: r, y: o, platform: i, rects: s, elements: l, strategy: a } = e,
    {
      boundary: u = "clippingAncestors",
      rootBoundary: f = "viewport",
      elementContext: p = "floating",
      altBoundary: c = !1,
      padding: y = 0,
    } = Ht(t, e),
    x = lm(y),
    b = l[c ? (p === "floating" ? "reference" : "floating") : p],
    m = ms(
      await i.getClippingRect({
        element:
          (n = await (i.isElement == null ? void 0 : i.isElement(b))) == null ||
          n
            ? b
            : b.contextElement ||
              (await (i.getDocumentElement == null
                ? void 0
                : i.getDocumentElement(l.floating))),
        boundary: u,
        rootBoundary: f,
        strategy: a,
      })
    ),
    h =
      p === "floating"
        ? { x: r, y: o, width: s.floating.width, height: s.floating.height }
        : s.reference,
    g = await (i.getOffsetParent == null
      ? void 0
      : i.getOffsetParent(l.floating)),
    S = (await (i.isElement == null ? void 0 : i.isElement(g)))
      ? (await (i.getScale == null ? void 0 : i.getScale(g))) || { x: 1, y: 1 }
      : { x: 1, y: 1 },
    E = ms(
      i.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: l,
            rect: h,
            offsetParent: g,
            strategy: a,
          })
        : h
    );
  return {
    top: (m.top - E.top + x.top) / S.y,
    bottom: (E.bottom - m.bottom + x.bottom) / S.y,
    left: (m.left - E.left + x.left) / S.x,
    right: (E.right - m.right + x.right) / S.x,
  };
}
const c1 = (e) => ({
    name: "arrow",
    options: e,
    async fn(t) {
      const {
          x: n,
          y: r,
          placement: o,
          rects: i,
          platform: s,
          elements: l,
          middlewareData: a,
        } = t,
        { element: u, padding: f = 0 } = Ht(e, t) || {};
      if (u == null) return {};
      const p = lm(f),
        c = { x: n, y: r },
        y = Wu(o),
        x = Vu(y),
        v = await s.getDimensions(u),
        b = y === "y",
        m = b ? "top" : "left",
        h = b ? "bottom" : "right",
        g = b ? "clientHeight" : "clientWidth",
        S = i.reference[x] + i.reference[y] - c[y] - i.floating[x],
        E = c[y] - i.reference[y],
        k = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
      let N = k ? k[g] : 0;
      (!N || !(await (s.isElement == null ? void 0 : s.isElement(k)))) &&
        (N = l.floating[g] || i.floating[x]);
      const T = S / 2 - E / 2,
        I = N / 2 - v[x] / 2 - 1,
        _ = Nn(p[m], I),
        $ = Nn(p[h], I),
        D = _,
        H = N - v[x] - $,
        A = N / 2 - v[x] / 2 + T,
        Q = _a(D, A, H),
        U =
          !a.arrow &&
          Gr(o) != null &&
          A !== Q &&
          i.reference[x] / 2 - (A < D ? _ : $) - v[x] / 2 < 0,
        K = U ? (A < D ? A - D : A - H) : 0;
      return {
        [y]: c[y] + K,
        data: {
          [y]: Q,
          centerOffset: A - Q - K,
          ...(U && { alignmentOffset: K }),
        },
        reset: U,
      };
    },
  }),
  d1 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "flip",
        options: e,
        async fn(t) {
          var n, r;
          const {
              placement: o,
              middlewareData: i,
              rects: s,
              initialPlacement: l,
              platform: a,
              elements: u,
            } = t,
            {
              mainAxis: f = !0,
              crossAxis: p = !0,
              fallbackPlacements: c,
              fallbackStrategy: y = "bestFit",
              fallbackAxisSideDirection: x = "none",
              flipAlignment: v = !0,
              ...b
            } = Ht(e, t);
          if ((n = i.arrow) != null && n.alignmentOffset) return {};
          const m = Qt(o),
            h = Tn(l),
            g = Qt(l) === l,
            S = await (a.isRTL == null ? void 0 : a.isRTL(u.floating)),
            E = c || (g || !v ? [hs(l)] : i1(l)),
            k = x !== "none";
          !c && k && E.push(...l1(l, v, x, S));
          const N = [l, ...E],
            T = await $o(t, b),
            I = [];
          let _ = ((r = i.flip) == null ? void 0 : r.overflows) || [];
          if ((f && I.push(T[m]), p)) {
            const A = o1(o, s, S);
            I.push(T[A[0]], T[A[1]]);
          }
          if (
            ((_ = [..._, { placement: o, overflows: I }]),
            !I.every((A) => A <= 0))
          ) {
            var $, D;
            const A = ((($ = i.flip) == null ? void 0 : $.index) || 0) + 1,
              Q = N[A];
            if (Q)
              return {
                data: { index: A, overflows: _ },
                reset: { placement: Q },
              };
            let U =
              (D = _.filter((K) => K.overflows[0] <= 0).sort(
                (K, C) => K.overflows[1] - C.overflows[1]
              )[0]) == null
                ? void 0
                : D.placement;
            if (!U)
              switch (y) {
                case "bestFit": {
                  var H;
                  const K =
                    (H = _.filter((C) => {
                      if (k) {
                        const R = Tn(C.placement);
                        return R === h || R === "y";
                      }
                      return !0;
                    })
                      .map((C) => [
                        C.placement,
                        C.overflows
                          .filter((R) => R > 0)
                          .reduce((R, z) => R + z, 0),
                      ])
                      .sort((C, R) => C[1] - R[1])[0]) == null
                      ? void 0
                      : H[0];
                  K && (U = K);
                  break;
                }
                case "initialPlacement":
                  U = l;
                  break;
              }
            if (o !== U) return { reset: { placement: U } };
          }
          return {};
        },
      }
    );
  };
function kd(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width,
  };
}
function Nd(e) {
  return t1.some((t) => e[t] >= 0);
}
const f1 = function (e) {
  return (
    e === void 0 && (e = {}),
    {
      name: "hide",
      options: e,
      async fn(t) {
        const { rects: n } = t,
          { strategy: r = "referenceHidden", ...o } = Ht(e, t);
        switch (r) {
          case "referenceHidden": {
            const i = await $o(t, { ...o, elementContext: "reference" }),
              s = kd(i, n.reference);
            return {
              data: { referenceHiddenOffsets: s, referenceHidden: Nd(s) },
            };
          }
          case "escaped": {
            const i = await $o(t, { ...o, altBoundary: !0 }),
              s = kd(i, n.floating);
            return { data: { escapedOffsets: s, escaped: Nd(s) } };
          }
          default:
            return {};
        }
      },
    }
  );
};
async function p1(e, t) {
  const { placement: n, platform: r, elements: o } = e,
    i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)),
    s = Qt(n),
    l = Gr(n),
    a = Tn(n) === "y",
    u = ["left", "top"].includes(s) ? -1 : 1,
    f = i && a ? -1 : 1,
    p = Ht(t, e);
  let {
    mainAxis: c,
    crossAxis: y,
    alignmentAxis: x,
  } = typeof p == "number"
    ? { mainAxis: p, crossAxis: 0, alignmentAxis: null }
    : {
        mainAxis: p.mainAxis || 0,
        crossAxis: p.crossAxis || 0,
        alignmentAxis: p.alignmentAxis,
      };
  return (
    l && typeof x == "number" && (y = l === "end" ? x * -1 : x),
    a ? { x: y * f, y: c * u } : { x: c * u, y: y * f }
  );
}
const h1 = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(t) {
          var n, r;
          const { x: o, y: i, placement: s, middlewareData: l } = t,
            a = await p1(t, e);
          return s === ((n = l.offset) == null ? void 0 : n.placement) &&
            (r = l.arrow) != null &&
            r.alignmentOffset
            ? {}
            : { x: o + a.x, y: i + a.y, data: { ...a, placement: s } };
        },
      }
    );
  },
  m1 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(t) {
          const { x: n, y: r, placement: o } = t,
            {
              mainAxis: i = !0,
              crossAxis: s = !1,
              limiter: l = {
                fn: (b) => {
                  let { x: m, y: h } = b;
                  return { x: m, y: h };
                },
              },
              ...a
            } = Ht(e, t),
            u = { x: n, y: r },
            f = await $o(t, a),
            p = Tn(Qt(o)),
            c = Bu(p);
          let y = u[c],
            x = u[p];
          if (i) {
            const b = c === "y" ? "top" : "left",
              m = c === "y" ? "bottom" : "right",
              h = y + f[b],
              g = y - f[m];
            y = _a(h, y, g);
          }
          if (s) {
            const b = p === "y" ? "top" : "left",
              m = p === "y" ? "bottom" : "right",
              h = x + f[b],
              g = x - f[m];
            x = _a(h, x, g);
          }
          const v = l.fn({ ...t, [c]: y, [p]: x });
          return {
            ...v,
            data: { x: v.x - n, y: v.y - r, enabled: { [c]: i, [p]: s } },
          };
        },
      }
    );
  },
  g1 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        options: e,
        fn(t) {
          const { x: n, y: r, placement: o, rects: i, middlewareData: s } = t,
            { offset: l = 0, mainAxis: a = !0, crossAxis: u = !0 } = Ht(e, t),
            f = { x: n, y: r },
            p = Tn(o),
            c = Bu(p);
          let y = f[c],
            x = f[p];
          const v = Ht(l, t),
            b =
              typeof v == "number"
                ? { mainAxis: v, crossAxis: 0 }
                : { mainAxis: 0, crossAxis: 0, ...v };
          if (a) {
            const g = c === "y" ? "height" : "width",
              S = i.reference[c] - i.floating[g] + b.mainAxis,
              E = i.reference[c] + i.reference[g] - b.mainAxis;
            y < S ? (y = S) : y > E && (y = E);
          }
          if (u) {
            var m, h;
            const g = c === "y" ? "width" : "height",
              S = ["top", "left"].includes(Qt(o)),
              E =
                i.reference[p] -
                i.floating[g] +
                ((S && ((m = s.offset) == null ? void 0 : m[p])) || 0) +
                (S ? 0 : b.crossAxis),
              k =
                i.reference[p] +
                i.reference[g] +
                (S ? 0 : ((h = s.offset) == null ? void 0 : h[p]) || 0) -
                (S ? b.crossAxis : 0);
            x < E ? (x = E) : x > k && (x = k);
          }
          return { [c]: y, [p]: x };
        },
      }
    );
  },
  v1 = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "size",
        options: e,
        async fn(t) {
          var n, r;
          const { placement: o, rects: i, platform: s, elements: l } = t,
            { apply: a = () => {}, ...u } = Ht(e, t),
            f = await $o(t, u),
            p = Qt(o),
            c = Gr(o),
            y = Tn(o) === "y",
            { width: x, height: v } = i.floating;
          let b, m;
          p === "top" || p === "bottom"
            ? ((b = p),
              (m =
                c ===
                ((await (s.isRTL == null ? void 0 : s.isRTL(l.floating)))
                  ? "start"
                  : "end")
                  ? "left"
                  : "right"))
            : ((m = p), (b = c === "end" ? "top" : "bottom"));
          const h = v - f.top - f.bottom,
            g = x - f.left - f.right,
            S = Nn(v - f[b], h),
            E = Nn(x - f[m], g),
            k = !t.middlewareData.shift;
          let N = S,
            T = E;
          if (
            ((n = t.middlewareData.shift) != null && n.enabled.x && (T = g),
            (r = t.middlewareData.shift) != null && r.enabled.y && (N = h),
            k && !c)
          ) {
            const _ = Ye(f.left, 0),
              $ = Ye(f.right, 0),
              D = Ye(f.top, 0),
              H = Ye(f.bottom, 0);
            y
              ? (T = x - 2 * (_ !== 0 || $ !== 0 ? _ + $ : Ye(f.left, f.right)))
              : (N =
                  v - 2 * (D !== 0 || H !== 0 ? D + H : Ye(f.top, f.bottom)));
          }
          await a({ ...t, availableWidth: T, availableHeight: N });
          const I = await s.getDimensions(l.floating);
          return x !== I.width || v !== I.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function Fs() {
  return typeof window < "u";
}
function qr(e) {
  return am(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Xe(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function At(e) {
  var t;
  return (t = (am(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : t.documentElement;
}
function am(e) {
  return Fs() ? e instanceof Node || e instanceof Xe(e).Node : !1;
}
function xt(e) {
  return Fs() ? e instanceof Element || e instanceof Xe(e).Element : !1;
}
function _t(e) {
  return Fs() ? e instanceof HTMLElement || e instanceof Xe(e).HTMLElement : !1;
}
function Pd(e) {
  return !Fs() || typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof Xe(e).ShadowRoot;
}
function Zo(e) {
  const { overflow: t, overflowX: n, overflowY: r, display: o } = wt(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
    !["inline", "contents"].includes(o)
  );
}
function y1(e) {
  return ["table", "td", "th"].includes(qr(e));
}
function $s(e) {
  return [":popover-open", ":modal"].some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
function Hu(e) {
  const t = Qu(),
    n = xt(e) ? wt(e) : e;
  return (
    n.transform !== "none" ||
    n.perspective !== "none" ||
    (n.containerType ? n.containerType !== "normal" : !1) ||
    (!t && (n.backdropFilter ? n.backdropFilter !== "none" : !1)) ||
    (!t && (n.filter ? n.filter !== "none" : !1)) ||
    ["transform", "perspective", "filter"].some((r) =>
      (n.willChange || "").includes(r)
    ) ||
    ["paint", "layout", "strict", "content"].some((r) =>
      (n.contain || "").includes(r)
    )
  );
}
function x1(e) {
  let t = jn(e);
  for (; _t(t) && !Vr(t); ) {
    if (Hu(t)) return t;
    if ($s(t)) return null;
    t = jn(t);
  }
  return null;
}
function Qu() {
  return typeof CSS > "u" || !CSS.supports
    ? !1
    : CSS.supports("-webkit-backdrop-filter", "none");
}
function Vr(e) {
  return ["html", "body", "#document"].includes(qr(e));
}
function wt(e) {
  return Xe(e).getComputedStyle(e);
}
function Us(e) {
  return xt(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function jn(e) {
  if (qr(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || (Pd(e) && e.host) || At(e);
  return Pd(t) ? t.host : t;
}
function um(e) {
  const t = jn(e);
  return Vr(t)
    ? e.ownerDocument
      ? e.ownerDocument.body
      : e.body
    : _t(t) && Zo(t)
    ? t
    : um(t);
}
function Uo(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = um(e),
    i = o === ((r = e.ownerDocument) == null ? void 0 : r.body),
    s = Xe(o);
  if (i) {
    const l = Ma(s);
    return t.concat(
      s,
      s.visualViewport || [],
      Zo(o) ? o : [],
      l && n ? Uo(l) : []
    );
  }
  return t.concat(o, Uo(o, [], n));
}
function Ma(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function cm(e) {
  const t = wt(e);
  let n = parseFloat(t.width) || 0,
    r = parseFloat(t.height) || 0;
  const o = _t(e),
    i = o ? e.offsetWidth : n,
    s = o ? e.offsetHeight : r,
    l = ps(n) !== i || ps(r) !== s;
  return l && ((n = i), (r = s)), { width: n, height: r, $: l };
}
function Ku(e) {
  return xt(e) ? e : e.contextElement;
}
function kr(e) {
  const t = Ku(e);
  if (!_t(t)) return Pn(1);
  const n = t.getBoundingClientRect(),
    { width: r, height: o, $: i } = cm(t);
  let s = (i ? ps(n.width) : n.width) / r,
    l = (i ? ps(n.height) : n.height) / o;
  return (
    (!s || !Number.isFinite(s)) && (s = 1),
    (!l || !Number.isFinite(l)) && (l = 1),
    { x: s, y: l }
  );
}
const w1 = Pn(0);
function dm(e) {
  const t = Xe(e);
  return !Qu() || !t.visualViewport
    ? w1
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function b1(e, t, n) {
  return t === void 0 && (t = !1), !n || (t && n !== Xe(e)) ? !1 : t;
}
function Xn(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(),
    i = Ku(e);
  let s = Pn(1);
  t && (r ? xt(r) && (s = kr(r)) : (s = kr(e)));
  const l = b1(i, n, r) ? dm(i) : Pn(0);
  let a = (o.left + l.x) / s.x,
    u = (o.top + l.y) / s.y,
    f = o.width / s.x,
    p = o.height / s.y;
  if (i) {
    const c = Xe(i),
      y = r && xt(r) ? Xe(r) : r;
    let x = c,
      v = Ma(x);
    for (; v && r && y !== x; ) {
      const b = kr(v),
        m = v.getBoundingClientRect(),
        h = wt(v),
        g = m.left + (v.clientLeft + parseFloat(h.paddingLeft)) * b.x,
        S = m.top + (v.clientTop + parseFloat(h.paddingTop)) * b.y;
      (a *= b.x),
        (u *= b.y),
        (f *= b.x),
        (p *= b.y),
        (a += g),
        (u += S),
        (x = Xe(v)),
        (v = Ma(x));
    }
  }
  return ms({ width: f, height: p, x: a, y: u });
}
function S1(e) {
  let { elements: t, rect: n, offsetParent: r, strategy: o } = e;
  const i = o === "fixed",
    s = At(r),
    l = t ? $s(t.floating) : !1;
  if (r === s || (l && i)) return n;
  let a = { scrollLeft: 0, scrollTop: 0 },
    u = Pn(1);
  const f = Pn(0),
    p = _t(r);
  if (
    (p || (!p && !i)) &&
    ((qr(r) !== "body" || Zo(s)) && (a = Us(r)), _t(r))
  ) {
    const c = Xn(r);
    (u = kr(r)), (f.x = c.x + r.clientLeft), (f.y = c.y + r.clientTop);
  }
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - a.scrollLeft * u.x + f.x,
    y: n.y * u.y - a.scrollTop * u.y + f.y,
  };
}
function E1(e) {
  return Array.from(e.getClientRects());
}
function La(e, t) {
  const n = Us(e).scrollLeft;
  return t ? t.left + n : Xn(At(e)).left + n;
}
function C1(e) {
  const t = At(e),
    n = Us(e),
    r = e.ownerDocument.body,
    o = Ye(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
    i = Ye(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let s = -n.scrollLeft + La(e);
  const l = -n.scrollTop;
  return (
    wt(r).direction === "rtl" && (s += Ye(t.clientWidth, r.clientWidth) - o),
    { width: o, height: i, x: s, y: l }
  );
}
function k1(e, t) {
  const n = Xe(e),
    r = At(e),
    o = n.visualViewport;
  let i = r.clientWidth,
    s = r.clientHeight,
    l = 0,
    a = 0;
  if (o) {
    (i = o.width), (s = o.height);
    const u = Qu();
    (!u || (u && t === "fixed")) && ((l = o.offsetLeft), (a = o.offsetTop));
  }
  return { width: i, height: s, x: l, y: a };
}
function N1(e, t) {
  const n = Xn(e, !0, t === "fixed"),
    r = n.top + e.clientTop,
    o = n.left + e.clientLeft,
    i = _t(e) ? kr(e) : Pn(1),
    s = e.clientWidth * i.x,
    l = e.clientHeight * i.y,
    a = o * i.x,
    u = r * i.y;
  return { width: s, height: l, x: a, y: u };
}
function Td(e, t, n) {
  let r;
  if (t === "viewport") r = k1(e, n);
  else if (t === "document") r = C1(At(e));
  else if (xt(t)) r = N1(t, n);
  else {
    const o = dm(e);
    r = { ...t, x: t.x - o.x, y: t.y - o.y };
  }
  return ms(r);
}
function fm(e, t) {
  const n = jn(e);
  return n === t || !xt(n) || Vr(n)
    ? !1
    : wt(n).position === "fixed" || fm(n, t);
}
function P1(e, t) {
  const n = t.get(e);
  if (n) return n;
  let r = Uo(e, [], !1).filter((l) => xt(l) && qr(l) !== "body"),
    o = null;
  const i = wt(e).position === "fixed";
  let s = i ? jn(e) : e;
  for (; xt(s) && !Vr(s); ) {
    const l = wt(s),
      a = Hu(s);
    !a && l.position === "fixed" && (o = null),
      (
        i
          ? !a && !o
          : (!a &&
              l.position === "static" &&
              !!o &&
              ["absolute", "fixed"].includes(o.position)) ||
            (Zo(s) && !a && fm(e, s))
      )
        ? (r = r.filter((f) => f !== s))
        : (o = l),
      (s = jn(s));
  }
  return t.set(e, r), r;
}
function T1(e) {
  let { element: t, boundary: n, rootBoundary: r, strategy: o } = e;
  const s = [
      ...(n === "clippingAncestors"
        ? $s(t)
          ? []
          : P1(t, this._c)
        : [].concat(n)),
      r,
    ],
    l = s[0],
    a = s.reduce((u, f) => {
      const p = Td(t, f, o);
      return (
        (u.top = Ye(p.top, u.top)),
        (u.right = Nn(p.right, u.right)),
        (u.bottom = Nn(p.bottom, u.bottom)),
        (u.left = Ye(p.left, u.left)),
        u
      );
    }, Td(t, l, o));
  return {
    width: a.right - a.left,
    height: a.bottom - a.top,
    x: a.left,
    y: a.top,
  };
}
function j1(e) {
  const { width: t, height: n } = cm(e);
  return { width: t, height: n };
}
function R1(e, t, n) {
  const r = _t(t),
    o = At(t),
    i = n === "fixed",
    s = Xn(e, !0, i, t);
  let l = { scrollLeft: 0, scrollTop: 0 };
  const a = Pn(0);
  if (r || (!r && !i))
    if (((qr(t) !== "body" || Zo(o)) && (l = Us(t)), r)) {
      const y = Xn(t, !0, i, t);
      (a.x = y.x + t.clientLeft), (a.y = y.y + t.clientTop);
    } else o && (a.x = La(o));
  let u = 0,
    f = 0;
  if (o && !r && !i) {
    const y = o.getBoundingClientRect();
    (f = y.top + l.scrollTop), (u = y.left + l.scrollLeft - La(o, y));
  }
  const p = s.left + l.scrollLeft - a.x - u,
    c = s.top + l.scrollTop - a.y - f;
  return { x: p, y: c, width: s.width, height: s.height };
}
function Rl(e) {
  return wt(e).position === "static";
}
function jd(e, t) {
  if (!_t(e) || wt(e).position === "fixed") return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return At(e) === n && (n = n.ownerDocument.body), n;
}
function pm(e, t) {
  const n = Xe(e);
  if ($s(e)) return n;
  if (!_t(e)) {
    let o = jn(e);
    for (; o && !Vr(o); ) {
      if (xt(o) && !Rl(o)) return o;
      o = jn(o);
    }
    return n;
  }
  let r = jd(e, t);
  for (; r && y1(r) && Rl(r); ) r = jd(r, t);
  return r && Vr(r) && Rl(r) && !Hu(r) ? n : r || x1(e) || n;
}
const O1 = async function (e) {
  const t = this.getOffsetParent || pm,
    n = this.getDimensions,
    r = await n(e.floating);
  return {
    reference: R1(e.reference, await t(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: r.width, height: r.height },
  };
};
function _1(e) {
  return wt(e).direction === "rtl";
}
const A1 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: S1,
  getDocumentElement: At,
  getClippingRect: T1,
  getOffsetParent: pm,
  getElementRects: O1,
  getClientRects: E1,
  getDimensions: j1,
  getScale: kr,
  isElement: xt,
  isRTL: _1,
};
function M1(e, t) {
  let n = null,
    r;
  const o = At(e);
  function i() {
    var l;
    clearTimeout(r), (l = n) == null || l.disconnect(), (n = null);
  }
  function s(l, a) {
    l === void 0 && (l = !1), a === void 0 && (a = 1), i();
    const { left: u, top: f, width: p, height: c } = e.getBoundingClientRect();
    if ((l || t(), !p || !c)) return;
    const y = Ci(f),
      x = Ci(o.clientWidth - (u + p)),
      v = Ci(o.clientHeight - (f + c)),
      b = Ci(u),
      h = {
        rootMargin: -y + "px " + -x + "px " + -v + "px " + -b + "px",
        threshold: Ye(0, Nn(1, a)) || 1,
      };
    let g = !0;
    function S(E) {
      const k = E[0].intersectionRatio;
      if (k !== a) {
        if (!g) return s();
        k
          ? s(!1, k)
          : (r = setTimeout(() => {
              s(!1, 1e-7);
            }, 1e3));
      }
      g = !1;
    }
    try {
      n = new IntersectionObserver(S, { ...h, root: o.ownerDocument });
    } catch {
      n = new IntersectionObserver(S, h);
    }
    n.observe(e);
  }
  return s(!0), i;
}
function L1(e, t, n, r) {
  r === void 0 && (r = {});
  const {
      ancestorScroll: o = !0,
      ancestorResize: i = !0,
      elementResize: s = typeof ResizeObserver == "function",
      layoutShift: l = typeof IntersectionObserver == "function",
      animationFrame: a = !1,
    } = r,
    u = Ku(e),
    f = o || i ? [...(u ? Uo(u) : []), ...Uo(t)] : [];
  f.forEach((m) => {
    o && m.addEventListener("scroll", n, { passive: !0 }),
      i && m.addEventListener("resize", n);
  });
  const p = u && l ? M1(u, n) : null;
  let c = -1,
    y = null;
  s &&
    ((y = new ResizeObserver((m) => {
      let [h] = m;
      h &&
        h.target === u &&
        y &&
        (y.unobserve(t),
        cancelAnimationFrame(c),
        (c = requestAnimationFrame(() => {
          var g;
          (g = y) == null || g.observe(t);
        }))),
        n();
    })),
    u && !a && y.observe(u),
    y.observe(t));
  let x,
    v = a ? Xn(e) : null;
  a && b();
  function b() {
    const m = Xn(e);
    v &&
      (m.x !== v.x ||
        m.y !== v.y ||
        m.width !== v.width ||
        m.height !== v.height) &&
      n(),
      (v = m),
      (x = requestAnimationFrame(b));
  }
  return (
    n(),
    () => {
      var m;
      f.forEach((h) => {
        o && h.removeEventListener("scroll", n),
          i && h.removeEventListener("resize", n);
      }),
        p == null || p(),
        (m = y) == null || m.disconnect(),
        (y = null),
        a && cancelAnimationFrame(x);
    }
  );
}
const I1 = h1,
  D1 = m1,
  z1 = d1,
  F1 = v1,
  $1 = f1,
  Rd = c1,
  U1 = g1,
  B1 = (e, t, n) => {
    const r = new Map(),
      o = { platform: A1, ...n },
      i = { ...o.platform, _c: r };
    return u1(e, t, { ...o, platform: i });
  };
var $i = typeof document < "u" ? w.useLayoutEffect : w.useEffect;
function gs(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (r = n; r-- !== 0; ) if (!gs(e[r], t[r])) return !1;
      return !0;
    }
    if (((o = Object.keys(e)), (n = o.length), n !== Object.keys(t).length))
      return !1;
    for (r = n; r-- !== 0; ) if (!{}.hasOwnProperty.call(t, o[r])) return !1;
    for (r = n; r-- !== 0; ) {
      const i = o[r];
      if (!(i === "_owner" && e.$$typeof) && !gs(e[i], t[i])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function hm(e) {
  return typeof window > "u"
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Od(e, t) {
  const n = hm(e);
  return Math.round(t * n) / n;
}
function Ol(e) {
  const t = w.useRef(e);
  return (
    $i(() => {
      t.current = e;
    }),
    t
  );
}
function V1(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: n = "absolute",
      middleware: r = [],
      platform: o,
      elements: { reference: i, floating: s } = {},
      transform: l = !0,
      whileElementsMounted: a,
      open: u,
    } = e,
    [f, p] = w.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [c, y] = w.useState(r);
  gs(c, r) || y(r);
  const [x, v] = w.useState(null),
    [b, m] = w.useState(null),
    h = w.useCallback((C) => {
      C !== k.current && ((k.current = C), v(C));
    }, []),
    g = w.useCallback((C) => {
      C !== N.current && ((N.current = C), m(C));
    }, []),
    S = i || x,
    E = s || b,
    k = w.useRef(null),
    N = w.useRef(null),
    T = w.useRef(f),
    I = a != null,
    _ = Ol(a),
    $ = Ol(o),
    D = Ol(u),
    H = w.useCallback(() => {
      if (!k.current || !N.current) return;
      const C = { placement: t, strategy: n, middleware: c };
      $.current && (C.platform = $.current),
        B1(k.current, N.current, C).then((R) => {
          const z = { ...R, isPositioned: D.current !== !1 };
          A.current &&
            !gs(T.current, z) &&
            ((T.current = z),
            Xo.flushSync(() => {
              p(z);
            }));
        });
    }, [c, t, n, $, D]);
  $i(() => {
    u === !1 &&
      T.current.isPositioned &&
      ((T.current.isPositioned = !1), p((C) => ({ ...C, isPositioned: !1 })));
  }, [u]);
  const A = w.useRef(!1);
  $i(
    () => (
      (A.current = !0),
      () => {
        A.current = !1;
      }
    ),
    []
  ),
    $i(() => {
      if ((S && (k.current = S), E && (N.current = E), S && E)) {
        if (_.current) return _.current(S, E, H);
        H();
      }
    }, [S, E, H, _, I]);
  const Q = w.useMemo(
      () => ({ reference: k, floating: N, setReference: h, setFloating: g }),
      [h, g]
    ),
    U = w.useMemo(() => ({ reference: S, floating: E }), [S, E]),
    K = w.useMemo(() => {
      const C = { position: n, left: 0, top: 0 };
      if (!U.floating) return C;
      const R = Od(U.floating, f.x),
        z = Od(U.floating, f.y);
      return l
        ? {
            ...C,
            transform: "translate(" + R + "px, " + z + "px)",
            ...(hm(U.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: n, left: R, top: z };
    }, [n, l, U.floating, f.x, f.y]);
  return w.useMemo(
    () => ({ ...f, update: H, refs: Q, elements: U, floatingStyles: K }),
    [f, H, Q, U, K]
  );
}
const W1 = (e) => {
    function t(n) {
      return {}.hasOwnProperty.call(n, "current");
    }
    return {
      name: "arrow",
      options: e,
      fn(n) {
        const { element: r, padding: o } = typeof e == "function" ? e(n) : e;
        return r && t(r)
          ? r.current != null
            ? Rd({ element: r.current, padding: o }).fn(n)
            : {}
          : r
          ? Rd({ element: r, padding: o }).fn(n)
          : {};
      },
    };
  },
  H1 = (e, t) => ({ ...I1(e), options: [e, t] }),
  Q1 = (e, t) => ({ ...D1(e), options: [e, t] }),
  K1 = (e, t) => ({ ...U1(e), options: [e, t] }),
  Y1 = (e, t) => ({ ...z1(e), options: [e, t] }),
  G1 = (e, t) => ({ ...F1(e), options: [e, t] }),
  q1 = (e, t) => ({ ...$1(e), options: [e, t] }),
  X1 = (e, t) => ({ ...W1(e), options: [e, t] });
var Z1 = "Arrow",
  mm = w.forwardRef((e, t) => {
    const { children: n, width: r = 10, height: o = 5, ...i } = e;
    return d.jsx(Ve.svg, {
      ...i,
      ref: t,
      width: r,
      height: o,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? n : d.jsx("polygon", { points: "0,0 30,0 15,10" }),
    });
  });
mm.displayName = Z1;
var J1 = mm;
function ew(e, t = []) {
  let n = [];
  function r(i, s) {
    const l = w.createContext(s),
      a = n.length;
    n = [...n, s];
    function u(p) {
      const { scope: c, children: y, ...x } = p,
        v = (c == null ? void 0 : c[e][a]) || l,
        b = w.useMemo(() => x, Object.values(x));
      return d.jsx(v.Provider, { value: b, children: y });
    }
    function f(p, c) {
      const y = (c == null ? void 0 : c[e][a]) || l,
        x = w.useContext(y);
      if (x) return x;
      if (s !== void 0) return s;
      throw new Error(`\`${p}\` must be used within \`${i}\``);
    }
    return (u.displayName = i + "Provider"), [u, f];
  }
  const o = () => {
    const i = n.map((s) => w.createContext(s));
    return function (l) {
      const a = (l == null ? void 0 : l[e]) || i;
      return w.useMemo(() => ({ [`__scope${e}`]: { ...l, [e]: a } }), [l, a]);
    };
  };
  return (o.scopeName = e), [r, tw(o, ...t)];
}
function tw(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (i) {
      const s = r.reduce((l, { useScope: a, scopeName: u }) => {
        const p = a(i)[`__scope${u}`];
        return { ...l, ...p };
      }, {});
      return w.useMemo(() => ({ [`__scope${t.scopeName}`]: s }), [s]);
    };
  };
  return (n.scopeName = t.scopeName), n;
}
function nw(e) {
  const [t, n] = w.useState(void 0);
  return (
    qn(() => {
      if (e) {
        n({ width: e.offsetWidth, height: e.offsetHeight });
        const r = new ResizeObserver((o) => {
          if (!Array.isArray(o) || !o.length) return;
          const i = o[0];
          let s, l;
          if ("borderBoxSize" in i) {
            const a = i.borderBoxSize,
              u = Array.isArray(a) ? a[0] : a;
            (s = u.inlineSize), (l = u.blockSize);
          } else (s = e.offsetWidth), (l = e.offsetHeight);
          n({ width: s, height: l });
        });
        return r.observe(e, { box: "border-box" }), () => r.unobserve(e);
      } else n(void 0);
    }, [e]),
    t
  );
}
var gm = "Popper",
  [vm, ym] = ew(gm),
  [q2, xm] = vm(gm),
  wm = "PopperAnchor",
  bm = w.forwardRef((e, t) => {
    const { __scopePopper: n, virtualRef: r, ...o } = e,
      i = xm(wm, n),
      s = w.useRef(null),
      l = yt(t, s);
    return (
      w.useEffect(() => {
        i.onAnchorChange((r == null ? void 0 : r.current) || s.current);
      }),
      r ? null : d.jsx(Ve.div, { ...o, ref: l })
    );
  });
bm.displayName = wm;
var Yu = "PopperContent",
  [rw, ow] = vm(Yu),
  Sm = w.forwardRef((e, t) => {
    var at, Yt, Gt, qt, Jo, tr;
    const {
        __scopePopper: n,
        side: r = "bottom",
        sideOffset: o = 0,
        align: i = "center",
        alignOffset: s = 0,
        arrowPadding: l = 0,
        avoidCollisions: a = !0,
        collisionBoundary: u = [],
        collisionPadding: f = 0,
        sticky: p = "partial",
        hideWhenDetached: c = !1,
        updatePositionStrategy: y = "optimized",
        onPlaced: x,
        ...v
      } = e,
      b = xm(Yu, n),
      [m, h] = w.useState(null),
      g = yt(t, (An) => h(An)),
      [S, E] = w.useState(null),
      k = nw(S),
      N = (k == null ? void 0 : k.width) ?? 0,
      T = (k == null ? void 0 : k.height) ?? 0,
      I = r + (i !== "center" ? "-" + i : ""),
      _ =
        typeof f == "number"
          ? f
          : { top: 0, right: 0, bottom: 0, left: 0, ...f },
      $ = Array.isArray(u) ? u : [u],
      D = $.length > 0,
      H = { padding: _, boundary: $.filter(sw), altBoundary: D },
      {
        refs: A,
        floatingStyles: Q,
        placement: U,
        isPositioned: K,
        middlewareData: C,
      } = V1({
        strategy: "fixed",
        placement: I,
        whileElementsMounted: (...An) =>
          L1(...An, { animationFrame: y === "always" }),
        elements: { reference: b.anchor },
        middleware: [
          H1({ mainAxis: o + T, alignmentAxis: s }),
          a &&
            Q1({
              mainAxis: !0,
              crossAxis: !1,
              limiter: p === "partial" ? K1() : void 0,
              ...H,
            }),
          a && Y1({ ...H }),
          G1({
            ...H,
            apply: ({
              elements: An,
              rects: Xr,
              availableWidth: ei,
              availableHeight: Xt,
            }) => {
              const { width: Gs, height: qs } = Xr.reference,
                be = An.floating.style;
              be.setProperty("--radix-popper-available-width", `${ei}px`),
                be.setProperty("--radix-popper-available-height", `${Xt}px`),
                be.setProperty("--radix-popper-anchor-width", `${Gs}px`),
                be.setProperty("--radix-popper-anchor-height", `${qs}px`);
            },
          }),
          S && X1({ element: S, padding: l }),
          lw({ arrowWidth: N, arrowHeight: T }),
          c && q1({ strategy: "referenceHidden", ...H }),
        ],
      }),
      [R, z] = km(U),
      L = Ot(x);
    qn(() => {
      K && (L == null || L());
    }, [K, L]);
    const F = (at = C.arrow) == null ? void 0 : at.x,
      G = (Yt = C.arrow) == null ? void 0 : Yt.y,
      le = ((Gt = C.arrow) == null ? void 0 : Gt.centerOffset) !== 0,
      [We, Z] = w.useState();
    return (
      qn(() => {
        m && Z(window.getComputedStyle(m).zIndex);
      }, [m]),
      d.jsx("div", {
        ref: A.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Q,
          transform: K ? Q.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: We,
          "--radix-popper-transform-origin": [
            (qt = C.transformOrigin) == null ? void 0 : qt.x,
            (Jo = C.transformOrigin) == null ? void 0 : Jo.y,
          ].join(" "),
          ...(((tr = C.hide) == null ? void 0 : tr.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none",
          }),
        },
        dir: e.dir,
        children: d.jsx(rw, {
          scope: n,
          placedSide: R,
          onArrowChange: E,
          arrowX: F,
          arrowY: G,
          shouldHideArrow: le,
          children: d.jsx(Ve.div, {
            "data-side": R,
            "data-align": z,
            ...v,
            ref: g,
            style: { ...v.style, animation: K ? void 0 : "none" },
          }),
        }),
      })
    );
  });
Sm.displayName = Yu;
var Em = "PopperArrow",
  iw = { top: "bottom", right: "left", bottom: "top", left: "right" },
  Cm = w.forwardRef(function (t, n) {
    const { __scopePopper: r, ...o } = t,
      i = ow(Em, r),
      s = iw[i.placedSide];
    return d.jsx("span", {
      ref: i.onArrowChange,
      style: {
        position: "absolute",
        left: i.arrowX,
        top: i.arrowY,
        [s]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0",
        }[i.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)",
        }[i.placedSide],
        visibility: i.shouldHideArrow ? "hidden" : void 0,
      },
      children: d.jsx(J1, {
        ...o,
        ref: n,
        style: { ...o.style, display: "block" },
      }),
    });
  });
Cm.displayName = Em;
function sw(e) {
  return e !== null;
}
var lw = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var b, m, h;
    const { placement: n, rects: r, middlewareData: o } = t,
      s = ((b = o.arrow) == null ? void 0 : b.centerOffset) !== 0,
      l = s ? 0 : e.arrowWidth,
      a = s ? 0 : e.arrowHeight,
      [u, f] = km(n),
      p = { start: "0%", center: "50%", end: "100%" }[f],
      c = (((m = o.arrow) == null ? void 0 : m.x) ?? 0) + l / 2,
      y = (((h = o.arrow) == null ? void 0 : h.y) ?? 0) + a / 2;
    let x = "",
      v = "";
    return (
      u === "bottom"
        ? ((x = s ? p : `${c}px`), (v = `${-a}px`))
        : u === "top"
        ? ((x = s ? p : `${c}px`), (v = `${r.floating.height + a}px`))
        : u === "right"
        ? ((x = `${-a}px`), (v = s ? p : `${y}px`))
        : u === "left" &&
          ((x = `${r.floating.width + a}px`), (v = s ? p : `${y}px`)),
      { data: { x, y: v } }
    );
  },
});
function km(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
var aw = bm,
  uw = Sm,
  cw = Cm,
  [Bs, X2] = bh("Tooltip", [ym]),
  Gu = ym(),
  Nm = "TooltipProvider",
  dw = 700,
  _d = "tooltip.open",
  [fw, Pm] = Bs(Nm),
  Tm = (e) => {
    const {
        __scopeTooltip: t,
        delayDuration: n = dw,
        skipDelayDuration: r = 300,
        disableHoverableContent: o = !1,
        children: i,
      } = e,
      [s, l] = w.useState(!0),
      a = w.useRef(!1),
      u = w.useRef(0);
    return (
      w.useEffect(() => {
        const f = u.current;
        return () => window.clearTimeout(f);
      }, []),
      d.jsx(fw, {
        scope: t,
        isOpenDelayed: s,
        delayDuration: n,
        onOpen: w.useCallback(() => {
          window.clearTimeout(u.current), l(!1);
        }, []),
        onClose: w.useCallback(() => {
          window.clearTimeout(u.current),
            (u.current = window.setTimeout(() => l(!0), r));
        }, [r]),
        isPointerInTransitRef: a,
        onPointerInTransitChange: w.useCallback((f) => {
          a.current = f;
        }, []),
        disableHoverableContent: o,
        children: i,
      })
    );
  };
Tm.displayName = Nm;
var jm = "Tooltip",
  [Z2, Vs] = Bs(jm),
  Ia = "TooltipTrigger",
  pw = w.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...r } = e,
      o = Vs(Ia, n),
      i = Pm(Ia, n),
      s = Gu(n),
      l = w.useRef(null),
      a = yt(t, l, o.onTriggerChange),
      u = w.useRef(!1),
      f = w.useRef(!1),
      p = w.useCallback(() => (u.current = !1), []);
    return (
      w.useEffect(
        () => () => document.removeEventListener("pointerup", p),
        [p]
      ),
      d.jsx(aw, {
        asChild: !0,
        ...s,
        children: d.jsx(Ve.button, {
          "aria-describedby": o.open ? o.contentId : void 0,
          "data-state": o.stateAttribute,
          ...r,
          ref: a,
          onPointerMove: ge(e.onPointerMove, (c) => {
            c.pointerType !== "touch" &&
              !f.current &&
              !i.isPointerInTransitRef.current &&
              (o.onTriggerEnter(), (f.current = !0));
          }),
          onPointerLeave: ge(e.onPointerLeave, () => {
            o.onTriggerLeave(), (f.current = !1);
          }),
          onPointerDown: ge(e.onPointerDown, () => {
            (u.current = !0),
              document.addEventListener("pointerup", p, { once: !0 });
          }),
          onFocus: ge(e.onFocus, () => {
            u.current || o.onOpen();
          }),
          onBlur: ge(e.onBlur, o.onClose),
          onClick: ge(e.onClick, o.onClose),
        }),
      })
    );
  });
pw.displayName = Ia;
var hw = "TooltipPortal",
  [J2, mw] = Bs(hw, { forceMount: void 0 }),
  Wr = "TooltipContent",
  Rm = w.forwardRef((e, t) => {
    const n = mw(Wr, e.__scopeTooltip),
      { forceMount: r = n.forceMount, side: o = "top", ...i } = e,
      s = Vs(Wr, e.__scopeTooltip);
    return d.jsx(Du, {
      present: r || s.open,
      children: s.disableHoverableContent
        ? d.jsx(Om, { side: o, ...i, ref: t })
        : d.jsx(gw, { side: o, ...i, ref: t }),
    });
  }),
  gw = w.forwardRef((e, t) => {
    const n = Vs(Wr, e.__scopeTooltip),
      r = Pm(Wr, e.__scopeTooltip),
      o = w.useRef(null),
      i = yt(t, o),
      [s, l] = w.useState(null),
      { trigger: a, onClose: u } = n,
      f = o.current,
      { onPointerInTransitChange: p } = r,
      c = w.useCallback(() => {
        l(null), p(!1);
      }, [p]),
      y = w.useCallback(
        (x, v) => {
          const b = x.currentTarget,
            m = { x: x.clientX, y: x.clientY },
            h = ww(m, b.getBoundingClientRect()),
            g = bw(m, h),
            S = Sw(v.getBoundingClientRect()),
            E = Cw([...g, ...S]);
          l(E), p(!0);
        },
        [p]
      );
    return (
      w.useEffect(() => () => c(), [c]),
      w.useEffect(() => {
        if (a && f) {
          const x = (b) => y(b, f),
            v = (b) => y(b, a);
          return (
            a.addEventListener("pointerleave", x),
            f.addEventListener("pointerleave", v),
            () => {
              a.removeEventListener("pointerleave", x),
                f.removeEventListener("pointerleave", v);
            }
          );
        }
      }, [a, f, y, c]),
      w.useEffect(() => {
        if (s) {
          const x = (v) => {
            const b = v.target,
              m = { x: v.clientX, y: v.clientY },
              h =
                (a == null ? void 0 : a.contains(b)) ||
                (f == null ? void 0 : f.contains(b)),
              g = !Ew(m, s);
            h ? c() : g && (c(), u());
          };
          return (
            document.addEventListener("pointermove", x),
            () => document.removeEventListener("pointermove", x)
          );
        }
      }, [a, f, s, u, c]),
      d.jsx(Om, { ...e, ref: i })
    );
  }),
  [vw, yw] = Bs(jm, { isInside: !1 }),
  Om = w.forwardRef((e, t) => {
    const {
        __scopeTooltip: n,
        children: r,
        "aria-label": o,
        onEscapeKeyDown: i,
        onPointerDownOutside: s,
        ...l
      } = e,
      a = Vs(Wr, n),
      u = Gu(n),
      { onClose: f } = a;
    return (
      w.useEffect(
        () => (
          document.addEventListener(_d, f),
          () => document.removeEventListener(_d, f)
        ),
        [f]
      ),
      w.useEffect(() => {
        if (a.trigger) {
          const p = (c) => {
            const y = c.target;
            y != null && y.contains(a.trigger) && f();
          };
          return (
            window.addEventListener("scroll", p, { capture: !0 }),
            () => window.removeEventListener("scroll", p, { capture: !0 })
          );
        }
      }, [a.trigger, f]),
      d.jsx(Iu, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: i,
        onPointerDownOutside: s,
        onFocusOutside: (p) => p.preventDefault(),
        onDismiss: f,
        children: d.jsxs(uw, {
          "data-state": a.stateAttribute,
          ...u,
          ...l,
          ref: t,
          style: {
            ...l.style,
            "--radix-tooltip-content-transform-origin":
              "var(--radix-popper-transform-origin)",
            "--radix-tooltip-content-available-width":
              "var(--radix-popper-available-width)",
            "--radix-tooltip-content-available-height":
              "var(--radix-popper-available-height)",
            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-tooltip-trigger-height":
              "var(--radix-popper-anchor-height)",
          },
          children: [
            d.jsx(wh, { children: r }),
            d.jsx(vw, {
              scope: n,
              isInside: !0,
              children: d.jsx(sy, {
                id: a.contentId,
                role: "tooltip",
                children: o || r,
              }),
            }),
          ],
        }),
      })
    );
  });
Rm.displayName = Wr;
var _m = "TooltipArrow",
  xw = w.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...r } = e,
      o = Gu(n);
    return yw(_m, n).isInside ? null : d.jsx(cw, { ...o, ...r, ref: t });
  });
xw.displayName = _m;
function ww(e, t) {
  const n = Math.abs(t.top - e.y),
    r = Math.abs(t.bottom - e.y),
    o = Math.abs(t.right - e.x),
    i = Math.abs(t.left - e.x);
  switch (Math.min(n, r, o, i)) {
    case i:
      return "left";
    case o:
      return "right";
    case n:
      return "top";
    case r:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function bw(e, t, n = 5) {
  const r = [];
  switch (t) {
    case "top":
      r.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
      break;
    case "bottom":
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
      break;
    case "left":
      r.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
      break;
    case "right":
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
      break;
  }
  return r;
}
function Sw(e) {
  const { top: t, right: n, bottom: r, left: o } = e;
  return [
    { x: o, y: t },
    { x: n, y: t },
    { x: n, y: r },
    { x: o, y: r },
  ];
}
function Ew(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let i = 0, s = t.length - 1; i < t.length; s = i++) {
    const l = t[i].x,
      a = t[i].y,
      u = t[s].x,
      f = t[s].y;
    a > r != f > r && n < ((u - l) * (r - a)) / (f - a) + l && (o = !o);
  }
  return o;
}
function Cw(e) {
  const t = e.slice();
  return (
    t.sort((n, r) =>
      n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0
    ),
    kw(t)
  );
}
function kw(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    for (; t.length >= 2; ) {
      const i = t[t.length - 1],
        s = t[t.length - 2];
      if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x)) t.pop();
      else break;
    }
    t.push(o);
  }
  t.pop();
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const o = e[r];
    for (; n.length >= 2; ) {
      const i = n[n.length - 1],
        s = n[n.length - 2];
      if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x)) n.pop();
      else break;
    }
    n.push(o);
  }
  return (
    n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y
      ? t
      : t.concat(n)
  );
}
var Nw = Tm,
  Am = Rm;
const Pw = Nw,
  Tw = w.forwardRef(({ className: e, sideOffset: t = 4, ...n }, r) =>
    d.jsx(Am, {
      ref: r,
      sideOffset: t,
      className: er(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        e
      ),
      ...n,
    })
  );
Tw.displayName = Am.displayName;
var Ws = class {
    constructor() {
      (this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          this.listeners.delete(e), this.onUnsubscribe();
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  Hs = typeof window > "u" || "Deno" in globalThis;
function dt() {}
function jw(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Rw(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function Ow(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function Ad(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function _w(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Md(e, t) {
  const {
    type: n = "all",
    exact: r,
    fetchStatus: o,
    predicate: i,
    queryKey: s,
    stale: l,
  } = e;
  if (s) {
    if (r) {
      if (t.queryHash !== qu(s, t.options)) return !1;
    } else if (!Vo(t.queryKey, s)) return !1;
  }
  if (n !== "all") {
    const a = t.isActive();
    if ((n === "active" && !a) || (n === "inactive" && a)) return !1;
  }
  return !(
    (typeof l == "boolean" && t.isStale() !== l) ||
    (o && o !== t.state.fetchStatus) ||
    (i && !i(t))
  );
}
function Ld(e, t) {
  const { exact: n, status: r, predicate: o, mutationKey: i } = e;
  if (i) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (Bo(t.options.mutationKey) !== Bo(i)) return !1;
    } else if (!Vo(t.options.mutationKey, i)) return !1;
  }
  return !((r && t.state.status !== r) || (o && !o(t)));
}
function qu(e, t) {
  return ((t == null ? void 0 : t.queryKeyHashFn) || Bo)(e);
}
function Bo(e) {
  return JSON.stringify(e, (t, n) =>
    Da(n)
      ? Object.keys(n)
          .sort()
          .reduce((r, o) => ((r[o] = n[o]), r), {})
      : n
  );
}
function Vo(e, t) {
  return e === t
    ? !0
    : typeof e != typeof t
    ? !1
    : e && t && typeof e == "object" && typeof t == "object"
    ? !Object.keys(t).some((n) => !Vo(e[n], t[n]))
    : !1;
}
function Mm(e, t) {
  if (e === t) return e;
  const n = Id(e) && Id(t);
  if (n || (Da(e) && Da(t))) {
    const r = n ? e : Object.keys(e),
      o = r.length,
      i = n ? t : Object.keys(t),
      s = i.length,
      l = n ? [] : {};
    let a = 0;
    for (let u = 0; u < s; u++) {
      const f = n ? u : i[u];
      ((!n && r.includes(f)) || n) && e[f] === void 0 && t[f] === void 0
        ? ((l[f] = void 0), a++)
        : ((l[f] = Mm(e[f], t[f])), l[f] === e[f] && e[f] !== void 0 && a++);
    }
    return o === s && a === o ? e : l;
  }
  return t;
}
function Id(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function Da(e) {
  if (!Dd(e)) return !1;
  const t = e.constructor;
  if (t === void 0) return !0;
  const n = t.prototype;
  return !(
    !Dd(n) ||
    !n.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function Dd(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function Aw(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function Mw(e, t, n) {
  return typeof n.structuralSharing == "function"
    ? n.structuralSharing(e, t)
    : n.structuralSharing !== !1
    ? Mm(e, t)
    : t;
}
function Lw(e, t, n = 0) {
  const r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function Iw(e, t, n = 0) {
  const r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
var Xu = Symbol();
function Lm(e, t) {
  return !e.queryFn && t != null && t.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === Xu
    ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))
    : e.queryFn;
}
var Fn,
  an,
  Pr,
  Yd,
  Dw =
    ((Yd = class extends Ws {
      constructor() {
        super();
        X(this, Fn);
        X(this, an);
        X(this, Pr);
        W(this, Pr, (t) => {
          if (!Hs && window.addEventListener) {
            const n = () => t();
            return (
              window.addEventListener("visibilitychange", n, !1),
              () => {
                window.removeEventListener("visibilitychange", n);
              }
            );
          }
        });
      }
      onSubscribe() {
        P(this, an) || this.setEventListener(P(this, Pr));
      }
      onUnsubscribe() {
        var t;
        this.hasListeners() ||
          ((t = P(this, an)) == null || t.call(this), W(this, an, void 0));
      }
      setEventListener(t) {
        var n;
        W(this, Pr, t),
          (n = P(this, an)) == null || n.call(this),
          W(
            this,
            an,
            t((r) => {
              typeof r == "boolean" ? this.setFocused(r) : this.onFocus();
            })
          );
      }
      setFocused(t) {
        P(this, Fn) !== t && (W(this, Fn, t), this.onFocus());
      }
      onFocus() {
        const t = this.isFocused();
        this.listeners.forEach((n) => {
          n(t);
        });
      }
      isFocused() {
        var t;
        return typeof P(this, Fn) == "boolean"
          ? P(this, Fn)
          : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !==
              "hidden";
      }
    }),
    (Fn = new WeakMap()),
    (an = new WeakMap()),
    (Pr = new WeakMap()),
    Yd),
  Im = new Dw(),
  Tr,
  un,
  jr,
  Gd,
  zw =
    ((Gd = class extends Ws {
      constructor() {
        super();
        X(this, Tr, !0);
        X(this, un);
        X(this, jr);
        W(this, jr, (t) => {
          if (!Hs && window.addEventListener) {
            const n = () => t(!0),
              r = () => t(!1);
            return (
              window.addEventListener("online", n, !1),
              window.addEventListener("offline", r, !1),
              () => {
                window.removeEventListener("online", n),
                  window.removeEventListener("offline", r);
              }
            );
          }
        });
      }
      onSubscribe() {
        P(this, un) || this.setEventListener(P(this, jr));
      }
      onUnsubscribe() {
        var t;
        this.hasListeners() ||
          ((t = P(this, un)) == null || t.call(this), W(this, un, void 0));
      }
      setEventListener(t) {
        var n;
        W(this, jr, t),
          (n = P(this, un)) == null || n.call(this),
          W(this, un, t(this.setOnline.bind(this)));
      }
      setOnline(t) {
        P(this, Tr) !== t &&
          (W(this, Tr, t),
          this.listeners.forEach((r) => {
            r(t);
          }));
      }
      isOnline() {
        return P(this, Tr);
      }
    }),
    (Tr = new WeakMap()),
    (un = new WeakMap()),
    (jr = new WeakMap()),
    Gd),
  vs = new zw();
function Fw() {
  let e, t;
  const n = new Promise((o, i) => {
    (e = o), (t = i);
  });
  (n.status = "pending"), n.catch(() => {});
  function r(o) {
    Object.assign(n, o), delete n.resolve, delete n.reject;
  }
  return (
    (n.resolve = (o) => {
      r({ status: "fulfilled", value: o }), e(o);
    }),
    (n.reject = (o) => {
      r({ status: "rejected", reason: o }), t(o);
    }),
    n
  );
}
function $w(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function Dm(e) {
  return (e ?? "online") === "online" ? vs.isOnline() : !0;
}
var zm = class extends Error {
  constructor(e) {
    super("CancelledError"),
      (this.revert = e == null ? void 0 : e.revert),
      (this.silent = e == null ? void 0 : e.silent);
  }
};
function _l(e) {
  return e instanceof zm;
}
function Fm(e) {
  let t = !1,
    n = 0,
    r = !1,
    o;
  const i = Fw(),
    s = (v) => {
      var b;
      r || (c(new zm(v)), (b = e.abort) == null || b.call(e));
    },
    l = () => {
      t = !0;
    },
    a = () => {
      t = !1;
    },
    u = () =>
      Im.isFocused() &&
      (e.networkMode === "always" || vs.isOnline()) &&
      e.canRun(),
    f = () => Dm(e.networkMode) && e.canRun(),
    p = (v) => {
      var b;
      r ||
        ((r = !0),
        (b = e.onSuccess) == null || b.call(e, v),
        o == null || o(),
        i.resolve(v));
    },
    c = (v) => {
      var b;
      r ||
        ((r = !0),
        (b = e.onError) == null || b.call(e, v),
        o == null || o(),
        i.reject(v));
    },
    y = () =>
      new Promise((v) => {
        var b;
        (o = (m) => {
          (r || u()) && v(m);
        }),
          (b = e.onPause) == null || b.call(e);
      }).then(() => {
        var v;
        (o = void 0), r || (v = e.onContinue) == null || v.call(e);
      }),
    x = () => {
      if (r) return;
      let v;
      const b = n === 0 ? e.initialPromise : void 0;
      try {
        v = b ?? e.fn();
      } catch (m) {
        v = Promise.reject(m);
      }
      Promise.resolve(v)
        .then(p)
        .catch((m) => {
          var k;
          if (r) return;
          const h = e.retry ?? (Hs ? 0 : 3),
            g = e.retryDelay ?? $w,
            S = typeof g == "function" ? g(n, m) : g,
            E =
              h === !0 ||
              (typeof h == "number" && n < h) ||
              (typeof h == "function" && h(n, m));
          if (t || !E) {
            c(m);
            return;
          }
          n++,
            (k = e.onFail) == null || k.call(e, n, m),
            Aw(S)
              .then(() => (u() ? void 0 : y()))
              .then(() => {
                t ? c(m) : x();
              });
        });
    };
  return {
    promise: i,
    cancel: s,
    continue: () => (o == null || o(), i),
    cancelRetry: l,
    continueRetry: a,
    canStart: f,
    start: () => (f() ? x() : y().then(x), i),
  };
}
function Uw() {
  let e = [],
    t = 0,
    n = (l) => {
      l();
    },
    r = (l) => {
      l();
    },
    o = (l) => setTimeout(l, 0);
  const i = (l) => {
      t
        ? e.push(l)
        : o(() => {
            n(l);
          });
    },
    s = () => {
      const l = e;
      (e = []),
        l.length &&
          o(() => {
            r(() => {
              l.forEach((a) => {
                n(a);
              });
            });
          });
    };
  return {
    batch: (l) => {
      let a;
      t++;
      try {
        a = l();
      } finally {
        t--, t || s();
      }
      return a;
    },
    batchCalls:
      (l) =>
      (...a) => {
        i(() => {
          l(...a);
        });
      },
    schedule: i,
    setNotifyFunction: (l) => {
      n = l;
    },
    setBatchNotifyFunction: (l) => {
      r = l;
    },
    setScheduler: (l) => {
      o = l;
    },
  };
}
var Ae = Uw(),
  $n,
  qd,
  $m =
    ((qd = class {
      constructor() {
        X(this, $n);
      }
      destroy() {
        this.clearGcTimeout();
      }
      scheduleGc() {
        this.clearGcTimeout(),
          Rw(this.gcTime) &&
            W(
              this,
              $n,
              setTimeout(() => {
                this.optionalRemove();
              }, this.gcTime)
            );
      }
      updateGcTime(e) {
        this.gcTime = Math.max(
          this.gcTime || 0,
          e ?? (Hs ? 1 / 0 : 5 * 60 * 1e3)
        );
      }
      clearGcTimeout() {
        P(this, $n) && (clearTimeout(P(this, $n)), W(this, $n, void 0));
      }
    }),
    ($n = new WeakMap()),
    qd),
  Rr,
  Or,
  tt,
  Te,
  Wo,
  Un,
  ft,
  Lt,
  Xd,
  Bw =
    ((Xd = class extends $m {
      constructor(t) {
        super();
        X(this, ft);
        X(this, Rr);
        X(this, Or);
        X(this, tt);
        X(this, Te);
        X(this, Wo);
        X(this, Un);
        W(this, Un, !1),
          W(this, Wo, t.defaultOptions),
          this.setOptions(t.options),
          (this.observers = []),
          W(this, tt, t.cache),
          (this.queryKey = t.queryKey),
          (this.queryHash = t.queryHash),
          W(this, Rr, Ww(this.options)),
          (this.state = t.state ?? P(this, Rr)),
          this.scheduleGc();
      }
      get meta() {
        return this.options.meta;
      }
      get promise() {
        var t;
        return (t = P(this, Te)) == null ? void 0 : t.promise;
      }
      setOptions(t) {
        (this.options = { ...P(this, Wo), ...t }),
          this.updateGcTime(this.options.gcTime);
      }
      optionalRemove() {
        !this.observers.length &&
          this.state.fetchStatus === "idle" &&
          P(this, tt).remove(this);
      }
      setData(t, n) {
        const r = Mw(this.state.data, t, this.options);
        return (
          ke(this, ft, Lt).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual,
          }),
          r
        );
      }
      setState(t, n) {
        ke(this, ft, Lt).call(this, {
          type: "setState",
          state: t,
          setStateOptions: n,
        });
      }
      cancel(t) {
        var r, o;
        const n = (r = P(this, Te)) == null ? void 0 : r.promise;
        return (
          (o = P(this, Te)) == null || o.cancel(t),
          n ? n.then(dt).catch(dt) : Promise.resolve()
        );
      }
      destroy() {
        super.destroy(), this.cancel({ silent: !0 });
      }
      reset() {
        this.destroy(), this.setState(P(this, Rr));
      }
      isActive() {
        return this.observers.some((t) => _w(t.options.enabled, this) !== !1);
      }
      isDisabled() {
        return this.getObserversCount() > 0
          ? !this.isActive()
          : this.options.queryFn === Xu ||
              this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
      }
      isStale() {
        return this.state.isInvalidated
          ? !0
          : this.getObserversCount() > 0
          ? this.observers.some((t) => t.getCurrentResult().isStale)
          : this.state.data === void 0;
      }
      isStaleByTime(t = 0) {
        return (
          this.state.isInvalidated ||
          this.state.data === void 0 ||
          !Ow(this.state.dataUpdatedAt, t)
        );
      }
      onFocus() {
        var n;
        const t = this.observers.find((r) => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({ cancelRefetch: !1 }),
          (n = P(this, Te)) == null || n.continue();
      }
      onOnline() {
        var n;
        const t = this.observers.find((r) => r.shouldFetchOnReconnect());
        t == null || t.refetch({ cancelRefetch: !1 }),
          (n = P(this, Te)) == null || n.continue();
      }
      addObserver(t) {
        this.observers.includes(t) ||
          (this.observers.push(t),
          this.clearGcTimeout(),
          P(this, tt).notify({
            type: "observerAdded",
            query: this,
            observer: t,
          }));
      }
      removeObserver(t) {
        this.observers.includes(t) &&
          ((this.observers = this.observers.filter((n) => n !== t)),
          this.observers.length ||
            (P(this, Te) &&
              (P(this, Un)
                ? P(this, Te).cancel({ revert: !0 })
                : P(this, Te).cancelRetry()),
            this.scheduleGc()),
          P(this, tt).notify({
            type: "observerRemoved",
            query: this,
            observer: t,
          }));
      }
      getObserversCount() {
        return this.observers.length;
      }
      invalidate() {
        this.state.isInvalidated ||
          ke(this, ft, Lt).call(this, { type: "invalidate" });
      }
      fetch(t, n) {
        var a, u, f;
        if (this.state.fetchStatus !== "idle") {
          if (this.state.data !== void 0 && n != null && n.cancelRefetch)
            this.cancel({ silent: !0 });
          else if (P(this, Te))
            return P(this, Te).continueRetry(), P(this, Te).promise;
        }
        if ((t && this.setOptions(t), !this.options.queryFn)) {
          const p = this.observers.find((c) => c.options.queryFn);
          p && this.setOptions(p.options);
        }
        const r = new AbortController(),
          o = (p) => {
            Object.defineProperty(p, "signal", {
              enumerable: !0,
              get: () => (W(this, Un, !0), r.signal),
            });
          },
          i = () => {
            const p = Lm(this.options, n),
              c = { queryKey: this.queryKey, meta: this.meta };
            return (
              o(c),
              W(this, Un, !1),
              this.options.persister ? this.options.persister(p, c, this) : p(c)
            );
          },
          s = {
            fetchOptions: n,
            options: this.options,
            queryKey: this.queryKey,
            state: this.state,
            fetchFn: i,
          };
        o(s),
          (a = this.options.behavior) == null || a.onFetch(s, this),
          W(this, Or, this.state),
          (this.state.fetchStatus === "idle" ||
            this.state.fetchMeta !==
              ((u = s.fetchOptions) == null ? void 0 : u.meta)) &&
            ke(this, ft, Lt).call(this, {
              type: "fetch",
              meta: (f = s.fetchOptions) == null ? void 0 : f.meta,
            });
        const l = (p) => {
          var c, y, x, v;
          (_l(p) && p.silent) ||
            ke(this, ft, Lt).call(this, { type: "error", error: p }),
            _l(p) ||
              ((y = (c = P(this, tt).config).onError) == null ||
                y.call(c, p, this),
              (v = (x = P(this, tt).config).onSettled) == null ||
                v.call(x, this.state.data, p, this)),
            this.scheduleGc();
        };
        return (
          W(
            this,
            Te,
            Fm({
              initialPromise: n == null ? void 0 : n.initialPromise,
              fn: s.fetchFn,
              abort: r.abort.bind(r),
              onSuccess: (p) => {
                var c, y, x, v;
                if (p === void 0) {
                  l(new Error(`${this.queryHash} data is undefined`));
                  return;
                }
                try {
                  this.setData(p);
                } catch (b) {
                  l(b);
                  return;
                }
                (y = (c = P(this, tt).config).onSuccess) == null ||
                  y.call(c, p, this),
                  (v = (x = P(this, tt).config).onSettled) == null ||
                    v.call(x, p, this.state.error, this),
                  this.scheduleGc();
              },
              onError: l,
              onFail: (p, c) => {
                ke(this, ft, Lt).call(this, {
                  type: "failed",
                  failureCount: p,
                  error: c,
                });
              },
              onPause: () => {
                ke(this, ft, Lt).call(this, { type: "pause" });
              },
              onContinue: () => {
                ke(this, ft, Lt).call(this, { type: "continue" });
              },
              retry: s.options.retry,
              retryDelay: s.options.retryDelay,
              networkMode: s.options.networkMode,
              canRun: () => !0,
            })
          ),
          P(this, Te).start()
        );
      }
    }),
    (Rr = new WeakMap()),
    (Or = new WeakMap()),
    (tt = new WeakMap()),
    (Te = new WeakMap()),
    (Wo = new WeakMap()),
    (Un = new WeakMap()),
    (ft = new WeakSet()),
    (Lt = function (t) {
      const n = (r) => {
        switch (t.type) {
          case "failed":
            return {
              ...r,
              fetchFailureCount: t.failureCount,
              fetchFailureReason: t.error,
            };
          case "pause":
            return { ...r, fetchStatus: "paused" };
          case "continue":
            return { ...r, fetchStatus: "fetching" };
          case "fetch":
            return {
              ...r,
              ...Vw(r.data, this.options),
              fetchMeta: t.meta ?? null,
            };
          case "success":
            return {
              ...r,
              data: t.data,
              dataUpdateCount: r.dataUpdateCount + 1,
              dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
              error: null,
              isInvalidated: !1,
              status: "success",
              ...(!t.manual && {
                fetchStatus: "idle",
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
          case "error":
            const o = t.error;
            return _l(o) && o.revert && P(this, Or)
              ? { ...P(this, Or), fetchStatus: "idle" }
              : {
                  ...r,
                  error: o,
                  errorUpdateCount: r.errorUpdateCount + 1,
                  errorUpdatedAt: Date.now(),
                  fetchFailureCount: r.fetchFailureCount + 1,
                  fetchFailureReason: o,
                  fetchStatus: "idle",
                  status: "error",
                };
          case "invalidate":
            return { ...r, isInvalidated: !0 };
          case "setState":
            return { ...r, ...t.state };
        }
      };
      (this.state = n(this.state)),
        Ae.batch(() => {
          this.observers.forEach((r) => {
            r.onQueryUpdate();
          }),
            P(this, tt).notify({ query: this, type: "updated", action: t });
        });
    }),
    Xd);
function Vw(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: Dm(t.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && { error: null, status: "pending" }),
  };
}
function Ww(e) {
  const t =
      typeof e.initialData == "function" ? e.initialData() : e.initialData,
    n = t !== void 0,
    r = n
      ? typeof e.initialDataUpdatedAt == "function"
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? r ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? "success" : "pending",
    fetchStatus: "idle",
  };
}
var kt,
  Zd,
  Hw =
    ((Zd = class extends Ws {
      constructor(t = {}) {
        super();
        X(this, kt);
        (this.config = t), W(this, kt, new Map());
      }
      build(t, n, r) {
        const o = n.queryKey,
          i = n.queryHash ?? qu(o, n);
        let s = this.get(i);
        return (
          s ||
            ((s = new Bw({
              cache: this,
              queryKey: o,
              queryHash: i,
              options: t.defaultQueryOptions(n),
              state: r,
              defaultOptions: t.getQueryDefaults(o),
            })),
            this.add(s)),
          s
        );
      }
      add(t) {
        P(this, kt).has(t.queryHash) ||
          (P(this, kt).set(t.queryHash, t),
          this.notify({ type: "added", query: t }));
      }
      remove(t) {
        const n = P(this, kt).get(t.queryHash);
        n &&
          (t.destroy(),
          n === t && P(this, kt).delete(t.queryHash),
          this.notify({ type: "removed", query: t }));
      }
      clear() {
        Ae.batch(() => {
          this.getAll().forEach((t) => {
            this.remove(t);
          });
        });
      }
      get(t) {
        return P(this, kt).get(t);
      }
      getAll() {
        return [...P(this, kt).values()];
      }
      find(t) {
        const n = { exact: !0, ...t };
        return this.getAll().find((r) => Md(n, r));
      }
      findAll(t = {}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter((r) => Md(t, r)) : n;
      }
      notify(t) {
        Ae.batch(() => {
          this.listeners.forEach((n) => {
            n(t);
          });
        });
      }
      onFocus() {
        Ae.batch(() => {
          this.getAll().forEach((t) => {
            t.onFocus();
          });
        });
      }
      onOnline() {
        Ae.batch(() => {
          this.getAll().forEach((t) => {
            t.onOnline();
          });
        });
      }
    }),
    (kt = new WeakMap()),
    Zd),
  Nt,
  Oe,
  Bn,
  Pt,
  nn,
  Jd,
  Qw =
    ((Jd = class extends $m {
      constructor(t) {
        super();
        X(this, Pt);
        X(this, Nt);
        X(this, Oe);
        X(this, Bn);
        (this.mutationId = t.mutationId),
          W(this, Oe, t.mutationCache),
          W(this, Nt, []),
          (this.state = t.state || Kw()),
          this.setOptions(t.options),
          this.scheduleGc();
      }
      setOptions(t) {
        (this.options = t), this.updateGcTime(this.options.gcTime);
      }
      get meta() {
        return this.options.meta;
      }
      addObserver(t) {
        P(this, Nt).includes(t) ||
          (P(this, Nt).push(t),
          this.clearGcTimeout(),
          P(this, Oe).notify({
            type: "observerAdded",
            mutation: this,
            observer: t,
          }));
      }
      removeObserver(t) {
        W(
          this,
          Nt,
          P(this, Nt).filter((n) => n !== t)
        ),
          this.scheduleGc(),
          P(this, Oe).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t,
          });
      }
      optionalRemove() {
        P(this, Nt).length ||
          (this.state.status === "pending"
            ? this.scheduleGc()
            : P(this, Oe).remove(this));
      }
      continue() {
        var t;
        return (
          ((t = P(this, Bn)) == null ? void 0 : t.continue()) ??
          this.execute(this.state.variables)
        );
      }
      async execute(t) {
        var o, i, s, l, a, u, f, p, c, y, x, v, b, m, h, g, S, E, k, N;
        W(
          this,
          Bn,
          Fm({
            fn: () =>
              this.options.mutationFn
                ? this.options.mutationFn(t)
                : Promise.reject(new Error("No mutationFn found")),
            onFail: (T, I) => {
              ke(this, Pt, nn).call(this, {
                type: "failed",
                failureCount: T,
                error: I,
              });
            },
            onPause: () => {
              ke(this, Pt, nn).call(this, { type: "pause" });
            },
            onContinue: () => {
              ke(this, Pt, nn).call(this, { type: "continue" });
            },
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => P(this, Oe).canRun(this),
          })
        );
        const n = this.state.status === "pending",
          r = !P(this, Bn).canStart();
        try {
          if (!n) {
            ke(this, Pt, nn).call(this, {
              type: "pending",
              variables: t,
              isPaused: r,
            }),
              await ((i = (o = P(this, Oe).config).onMutate) == null
                ? void 0
                : i.call(o, t, this));
            const I = await ((l = (s = this.options).onMutate) == null
              ? void 0
              : l.call(s, t));
            I !== this.state.context &&
              ke(this, Pt, nn).call(this, {
                type: "pending",
                context: I,
                variables: t,
                isPaused: r,
              });
          }
          const T = await P(this, Bn).start();
          return (
            await ((u = (a = P(this, Oe).config).onSuccess) == null
              ? void 0
              : u.call(a, T, t, this.state.context, this)),
            await ((p = (f = this.options).onSuccess) == null
              ? void 0
              : p.call(f, T, t, this.state.context)),
            await ((y = (c = P(this, Oe).config).onSettled) == null
              ? void 0
              : y.call(
                  c,
                  T,
                  null,
                  this.state.variables,
                  this.state.context,
                  this
                )),
            await ((v = (x = this.options).onSettled) == null
              ? void 0
              : v.call(x, T, null, t, this.state.context)),
            ke(this, Pt, nn).call(this, { type: "success", data: T }),
            T
          );
        } catch (T) {
          try {
            throw (
              (await ((m = (b = P(this, Oe).config).onError) == null
                ? void 0
                : m.call(b, T, t, this.state.context, this)),
              await ((g = (h = this.options).onError) == null
                ? void 0
                : g.call(h, T, t, this.state.context)),
              await ((E = (S = P(this, Oe).config).onSettled) == null
                ? void 0
                : E.call(
                    S,
                    void 0,
                    T,
                    this.state.variables,
                    this.state.context,
                    this
                  )),
              await ((N = (k = this.options).onSettled) == null
                ? void 0
                : N.call(k, void 0, T, t, this.state.context)),
              T)
            );
          } finally {
            ke(this, Pt, nn).call(this, { type: "error", error: T });
          }
        } finally {
          P(this, Oe).runNext(this);
        }
      }
    }),
    (Nt = new WeakMap()),
    (Oe = new WeakMap()),
    (Bn = new WeakMap()),
    (Pt = new WeakSet()),
    (nn = function (t) {
      const n = (r) => {
        switch (t.type) {
          case "failed":
            return {
              ...r,
              failureCount: t.failureCount,
              failureReason: t.error,
            };
          case "pause":
            return { ...r, isPaused: !0 };
          case "continue":
            return { ...r, isPaused: !1 };
          case "pending":
            return {
              ...r,
              context: t.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: t.isPaused,
              status: "pending",
              variables: t.variables,
              submittedAt: Date.now(),
            };
          case "success":
            return {
              ...r,
              data: t.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: "success",
              isPaused: !1,
            };
          case "error":
            return {
              ...r,
              data: void 0,
              error: t.error,
              failureCount: r.failureCount + 1,
              failureReason: t.error,
              isPaused: !1,
              status: "error",
            };
        }
      };
      (this.state = n(this.state)),
        Ae.batch(() => {
          P(this, Nt).forEach((r) => {
            r.onMutationUpdate(t);
          }),
            P(this, Oe).notify({ mutation: this, type: "updated", action: t });
        });
    }),
    Jd);
function Kw() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var He,
  Ho,
  ef,
  Yw =
    ((ef = class extends Ws {
      constructor(t = {}) {
        super();
        X(this, He);
        X(this, Ho);
        (this.config = t), W(this, He, new Map()), W(this, Ho, Date.now());
      }
      build(t, n, r) {
        const o = new Qw({
          mutationCache: this,
          mutationId: ++ri(this, Ho)._,
          options: t.defaultMutationOptions(n),
          state: r,
        });
        return this.add(o), o;
      }
      add(t) {
        const n = ki(t),
          r = P(this, He).get(n) ?? [];
        r.push(t),
          P(this, He).set(n, r),
          this.notify({ type: "added", mutation: t });
      }
      remove(t) {
        var r;
        const n = ki(t);
        if (P(this, He).has(n)) {
          const o =
            (r = P(this, He).get(n)) == null
              ? void 0
              : r.filter((i) => i !== t);
          o && (o.length === 0 ? P(this, He).delete(n) : P(this, He).set(n, o));
        }
        this.notify({ type: "removed", mutation: t });
      }
      canRun(t) {
        var r;
        const n =
          (r = P(this, He).get(ki(t))) == null
            ? void 0
            : r.find((o) => o.state.status === "pending");
        return !n || n === t;
      }
      runNext(t) {
        var r;
        const n =
          (r = P(this, He).get(ki(t))) == null
            ? void 0
            : r.find((o) => o !== t && o.state.isPaused);
        return (n == null ? void 0 : n.continue()) ?? Promise.resolve();
      }
      clear() {
        Ae.batch(() => {
          this.getAll().forEach((t) => {
            this.remove(t);
          });
        });
      }
      getAll() {
        return [...P(this, He).values()].flat();
      }
      find(t) {
        const n = { exact: !0, ...t };
        return this.getAll().find((r) => Ld(n, r));
      }
      findAll(t = {}) {
        return this.getAll().filter((n) => Ld(t, n));
      }
      notify(t) {
        Ae.batch(() => {
          this.listeners.forEach((n) => {
            n(t);
          });
        });
      }
      resumePausedMutations() {
        const t = this.getAll().filter((n) => n.state.isPaused);
        return Ae.batch(() =>
          Promise.all(t.map((n) => n.continue().catch(dt)))
        );
      }
    }),
    (He = new WeakMap()),
    (Ho = new WeakMap()),
    ef);
function ki(e) {
  var t;
  return (
    ((t = e.options.scope) == null ? void 0 : t.id) ?? String(e.mutationId)
  );
}
function zd(e) {
  return {
    onFetch: (t, n) => {
      var f, p, c, y, x;
      const r = t.options,
        o =
          (c =
            (p = (f = t.fetchOptions) == null ? void 0 : f.meta) == null
              ? void 0
              : p.fetchMore) == null
            ? void 0
            : c.direction,
        i = ((y = t.state.data) == null ? void 0 : y.pages) || [],
        s = ((x = t.state.data) == null ? void 0 : x.pageParams) || [];
      let l = { pages: [], pageParams: [] },
        a = 0;
      const u = async () => {
        let v = !1;
        const b = (g) => {
            Object.defineProperty(g, "signal", {
              enumerable: !0,
              get: () => (
                t.signal.aborted
                  ? (v = !0)
                  : t.signal.addEventListener("abort", () => {
                      v = !0;
                    }),
                t.signal
              ),
            });
          },
          m = Lm(t.options, t.fetchOptions),
          h = async (g, S, E) => {
            if (v) return Promise.reject();
            if (S == null && g.pages.length) return Promise.resolve(g);
            const k = {
              queryKey: t.queryKey,
              pageParam: S,
              direction: E ? "backward" : "forward",
              meta: t.options.meta,
            };
            b(k);
            const N = await m(k),
              { maxPages: T } = t.options,
              I = E ? Iw : Lw;
            return {
              pages: I(g.pages, N, T),
              pageParams: I(g.pageParams, S, T),
            };
          };
        if (o && i.length) {
          const g = o === "backward",
            S = g ? Gw : Fd,
            E = { pages: i, pageParams: s },
            k = S(r, E);
          l = await h(E, k, g);
        } else {
          const g = e ?? i.length;
          do {
            const S = a === 0 ? s[0] ?? r.initialPageParam : Fd(r, l);
            if (a > 0 && S == null) break;
            (l = await h(l, S)), a++;
          } while (a < g);
        }
        return l;
      };
      t.options.persister
        ? (t.fetchFn = () => {
            var v, b;
            return (b = (v = t.options).persister) == null
              ? void 0
              : b.call(
                  v,
                  u,
                  {
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal,
                  },
                  n
                );
          })
        : (t.fetchFn = u);
    },
  };
}
function Fd(e, { pages: t, pageParams: n }) {
  const r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function Gw(e, { pages: t, pageParams: n }) {
  var r;
  return t.length > 0
    ? (r = e.getPreviousPageParam) == null
      ? void 0
      : r.call(e, t[0], t, n[0], n)
    : void 0;
}
var de,
  cn,
  dn,
  _r,
  Ar,
  fn,
  Mr,
  Lr,
  tf,
  qw =
    ((tf = class {
      constructor(e = {}) {
        X(this, de);
        X(this, cn);
        X(this, dn);
        X(this, _r);
        X(this, Ar);
        X(this, fn);
        X(this, Mr);
        X(this, Lr);
        W(this, de, e.queryCache || new Hw()),
          W(this, cn, e.mutationCache || new Yw()),
          W(this, dn, e.defaultOptions || {}),
          W(this, _r, new Map()),
          W(this, Ar, new Map()),
          W(this, fn, 0);
      }
      mount() {
        ri(this, fn)._++,
          P(this, fn) === 1 &&
            (W(
              this,
              Mr,
              Im.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), P(this, de).onFocus());
              })
            ),
            W(
              this,
              Lr,
              vs.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), P(this, de).onOnline());
              })
            ));
      }
      unmount() {
        var e, t;
        ri(this, fn)._--,
          P(this, fn) === 0 &&
            ((e = P(this, Mr)) == null || e.call(this),
            W(this, Mr, void 0),
            (t = P(this, Lr)) == null || t.call(this),
            W(this, Lr, void 0));
      }
      isFetching(e) {
        return P(this, de).findAll({ ...e, fetchStatus: "fetching" }).length;
      }
      isMutating(e) {
        return P(this, cn).findAll({ ...e, status: "pending" }).length;
      }
      getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({ queryKey: e });
        return (n = P(this, de).get(t.queryHash)) == null
          ? void 0
          : n.state.data;
      }
      ensureQueryData(e) {
        const t = this.getQueryData(e.queryKey);
        if (t === void 0) return this.fetchQuery(e);
        {
          const n = this.defaultQueryOptions(e),
            r = P(this, de).build(this, n);
          return (
            e.revalidateIfStale &&
              r.isStaleByTime(Ad(n.staleTime, r)) &&
              this.prefetchQuery(n),
            Promise.resolve(t)
          );
        }
      }
      getQueriesData(e) {
        return P(this, de)
          .findAll(e)
          .map(({ queryKey: t, state: n }) => {
            const r = n.data;
            return [t, r];
          });
      }
      setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({ queryKey: e }),
          o = P(this, de).get(r.queryHash),
          i = o == null ? void 0 : o.state.data,
          s = jw(t, i);
        if (s !== void 0)
          return P(this, de)
            .build(this, r)
            .setData(s, { ...n, manual: !0 });
      }
      setQueriesData(e, t, n) {
        return Ae.batch(() =>
          P(this, de)
            .findAll(e)
            .map(({ queryKey: r }) => [r, this.setQueryData(r, t, n)])
        );
      }
      getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({ queryKey: e });
        return (n = P(this, de).get(t.queryHash)) == null ? void 0 : n.state;
      }
      removeQueries(e) {
        const t = P(this, de);
        Ae.batch(() => {
          t.findAll(e).forEach((n) => {
            t.remove(n);
          });
        });
      }
      resetQueries(e, t) {
        const n = P(this, de),
          r = { type: "active", ...e };
        return Ae.batch(
          () => (
            n.findAll(e).forEach((o) => {
              o.reset();
            }),
            this.refetchQueries(r, t)
          )
        );
      }
      cancelQueries(e = {}, t = {}) {
        const n = { revert: !0, ...t },
          r = Ae.batch(() =>
            P(this, de)
              .findAll(e)
              .map((o) => o.cancel(n))
          );
        return Promise.all(r).then(dt).catch(dt);
      }
      invalidateQueries(e = {}, t = {}) {
        return Ae.batch(() => {
          if (
            (P(this, de)
              .findAll(e)
              .forEach((r) => {
                r.invalidate();
              }),
            e.refetchType === "none")
          )
            return Promise.resolve();
          const n = { ...e, type: e.refetchType ?? e.type ?? "active" };
          return this.refetchQueries(n, t);
        });
      }
      refetchQueries(e = {}, t) {
        const n = {
            ...t,
            cancelRefetch: (t == null ? void 0 : t.cancelRefetch) ?? !0,
          },
          r = Ae.batch(() =>
            P(this, de)
              .findAll(e)
              .filter((o) => !o.isDisabled())
              .map((o) => {
                let i = o.fetch(void 0, n);
                return (
                  n.throwOnError || (i = i.catch(dt)),
                  o.state.fetchStatus === "paused" ? Promise.resolve() : i
                );
              })
          );
        return Promise.all(r).then(dt);
      }
      fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = P(this, de).build(this, t);
        return n.isStaleByTime(Ad(t.staleTime, n))
          ? n.fetch(t)
          : Promise.resolve(n.state.data);
      }
      prefetchQuery(e) {
        return this.fetchQuery(e).then(dt).catch(dt);
      }
      fetchInfiniteQuery(e) {
        return (e.behavior = zd(e.pages)), this.fetchQuery(e);
      }
      prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(dt).catch(dt);
      }
      ensureInfiniteQueryData(e) {
        return (e.behavior = zd(e.pages)), this.ensureQueryData(e);
      }
      resumePausedMutations() {
        return vs.isOnline()
          ? P(this, cn).resumePausedMutations()
          : Promise.resolve();
      }
      getQueryCache() {
        return P(this, de);
      }
      getMutationCache() {
        return P(this, cn);
      }
      getDefaultOptions() {
        return P(this, dn);
      }
      setDefaultOptions(e) {
        W(this, dn, e);
      }
      setQueryDefaults(e, t) {
        P(this, _r).set(Bo(e), { queryKey: e, defaultOptions: t });
      }
      getQueryDefaults(e) {
        const t = [...P(this, _r).values()];
        let n = {};
        return (
          t.forEach((r) => {
            Vo(e, r.queryKey) && (n = { ...n, ...r.defaultOptions });
          }),
          n
        );
      }
      setMutationDefaults(e, t) {
        P(this, Ar).set(Bo(e), { mutationKey: e, defaultOptions: t });
      }
      getMutationDefaults(e) {
        const t = [...P(this, Ar).values()];
        let n = {};
        return (
          t.forEach((r) => {
            Vo(e, r.mutationKey) && (n = { ...n, ...r.defaultOptions });
          }),
          n
        );
      }
      defaultQueryOptions(e) {
        if (e._defaulted) return e;
        const t = {
          ...P(this, dn).queries,
          ...this.getQueryDefaults(e.queryKey),
          ...e,
          _defaulted: !0,
        };
        return (
          t.queryHash || (t.queryHash = qu(t.queryKey, t)),
          t.refetchOnReconnect === void 0 &&
            (t.refetchOnReconnect = t.networkMode !== "always"),
          t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
          !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
          t.enabled !== !0 && t.queryFn === Xu && (t.enabled = !1),
          t
        );
      }
      defaultMutationOptions(e) {
        return e != null && e._defaulted
          ? e
          : {
              ...P(this, dn).mutations,
              ...((e == null ? void 0 : e.mutationKey) &&
                this.getMutationDefaults(e.mutationKey)),
              ...e,
              _defaulted: !0,
            };
      }
      clear() {
        P(this, de).clear(), P(this, cn).clear();
      }
    }),
    (de = new WeakMap()),
    (cn = new WeakMap()),
    (dn = new WeakMap()),
    (_r = new WeakMap()),
    (Ar = new WeakMap()),
    (fn = new WeakMap()),
    (Mr = new WeakMap()),
    (Lr = new WeakMap()),
    tf),
  Xw = w.createContext(void 0),
  Zw = ({ client: e, children: t }) => (
    w.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e]
    ),
    d.jsx(Xw.Provider, { value: e, children: t })
  );
/**
 * @remix-run/router v1.20.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function ys() {
  return (
    (ys = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    ys.apply(this, arguments)
  );
}
var mn;
(function (e) {
  (e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE");
})(mn || (mn = {}));
const $d = "popstate";
function Jw(e) {
  e === void 0 && (e = {});
  function t(r, o) {
    let { pathname: i, search: s, hash: l } = r.location;
    return za(
      "",
      { pathname: i, search: s, hash: l },
      (o.state && o.state.usr) || null,
      (o.state && o.state.key) || "default"
    );
  }
  function n(r, o) {
    return typeof o == "string" ? o : Bm(o);
  }
  return t2(t, n, null, e);
}
function Be(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function Um(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function e2() {
  return Math.random().toString(36).substr(2, 8);
}
function Ud(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function za(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    ys(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? Qs(t) : t,
      { state: n, key: (t && t.key) || r || e2() }
    )
  );
}
function Bm(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function Qs(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e);
  }
  return t;
}
function t2(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: o = document.defaultView, v5Compat: i = !1 } = r,
    s = o.history,
    l = mn.Pop,
    a = null,
    u = f();
  u == null && ((u = 0), s.replaceState(ys({}, s.state, { idx: u }), ""));
  function f() {
    return (s.state || { idx: null }).idx;
  }
  function p() {
    l = mn.Pop;
    let b = f(),
      m = b == null ? null : b - u;
    (u = b), a && a({ action: l, location: v.location, delta: m });
  }
  function c(b, m) {
    l = mn.Push;
    let h = za(v.location, b, m);
    u = f() + 1;
    let g = Ud(h, u),
      S = v.createHref(h);
    try {
      s.pushState(g, "", S);
    } catch (E) {
      if (E instanceof DOMException && E.name === "DataCloneError") throw E;
      o.location.assign(S);
    }
    i && a && a({ action: l, location: v.location, delta: 1 });
  }
  function y(b, m) {
    l = mn.Replace;
    let h = za(v.location, b, m);
    u = f();
    let g = Ud(h, u),
      S = v.createHref(h);
    s.replaceState(g, "", S),
      i && a && a({ action: l, location: v.location, delta: 0 });
  }
  function x(b) {
    let m = o.location.origin !== "null" ? o.location.origin : o.location.href,
      h = typeof b == "string" ? b : Bm(b);
    return (
      (h = h.replace(/ $/, "%20")),
      Be(
        m,
        "No window.location.(origin|href) available to create URL for href: " +
          h
      ),
      new URL(h, m)
    );
  }
  let v = {
    get action() {
      return l;
    },
    get location() {
      return e(o, s);
    },
    listen(b) {
      if (a) throw new Error("A history only accepts one active listener");
      return (
        o.addEventListener($d, p),
        (a = b),
        () => {
          o.removeEventListener($d, p), (a = null);
        }
      );
    },
    createHref(b) {
      return t(o, b);
    },
    createURL: x,
    encodeLocation(b) {
      let m = x(b);
      return { pathname: m.pathname, search: m.search, hash: m.hash };
    },
    push: c,
    replace: y,
    go(b) {
      return s.go(b);
    },
  };
  return v;
}
var Bd;
(function (e) {
  (e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error");
})(Bd || (Bd = {}));
function n2(e, t, n) {
  return n === void 0 && (n = "/"), r2(e, t, n, !1);
}
function r2(e, t, n, r) {
  let o = typeof t == "string" ? Qs(t) : t,
    i = Hm(o.pathname || "/", n);
  if (i == null) return null;
  let s = Vm(e);
  o2(s);
  let l = null;
  for (let a = 0; l == null && a < s.length; ++a) {
    let u = m2(i);
    l = p2(s[a], u, r);
  }
  return l;
}
function Vm(e, t, n, r) {
  t === void 0 && (t = []), n === void 0 && (n = []), r === void 0 && (r = "");
  let o = (i, s, l) => {
    let a = {
      relativePath: l === void 0 ? i.path || "" : l,
      caseSensitive: i.caseSensitive === !0,
      childrenIndex: s,
      route: i,
    };
    a.relativePath.startsWith("/") &&
      (Be(
        a.relativePath.startsWith(r),
        'Absolute route path "' +
          a.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes."
      ),
      (a.relativePath = a.relativePath.slice(r.length)));
    let u = Nr([r, a.relativePath]),
      f = n.concat(a);
    i.children &&
      i.children.length > 0 &&
      (Be(
        i.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + u + '".')
      ),
      Vm(i.children, t, f, u)),
      !(i.path == null && !i.index) &&
        t.push({ path: u, score: d2(u, i.index), routesMeta: f });
  };
  return (
    e.forEach((i, s) => {
      var l;
      if (i.path === "" || !((l = i.path) != null && l.includes("?"))) o(i, s);
      else for (let a of Wm(i.path)) o(i, s, a);
    }),
    t
  );
}
function Wm(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    o = n.endsWith("?"),
    i = n.replace(/\?$/, "");
  if (r.length === 0) return o ? [i, ""] : [i];
  let s = Wm(r.join("/")),
    l = [];
  return (
    l.push(...s.map((a) => (a === "" ? i : [i, a].join("/")))),
    o && l.push(...s),
    l.map((a) => (e.startsWith("/") && a === "" ? "/" : a))
  );
}
function o2(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : f2(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex)
        )
  );
}
const i2 = /^:[\w-]+$/,
  s2 = 3,
  l2 = 2,
  a2 = 1,
  u2 = 10,
  c2 = -2,
  Vd = (e) => e === "*";
function d2(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(Vd) && (r += c2),
    t && (r += l2),
    n
      .filter((o) => !Vd(o))
      .reduce((o, i) => o + (i2.test(i) ? s2 : i === "" ? a2 : u2), r)
  );
}
function f2(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, o) => r === t[o])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function p2(e, t, n) {
  let { routesMeta: r } = e,
    o = {},
    i = "/",
    s = [];
  for (let l = 0; l < r.length; ++l) {
    let a = r[l],
      u = l === r.length - 1,
      f = i === "/" ? t : t.slice(i.length) || "/",
      p = Wd(
        { path: a.relativePath, caseSensitive: a.caseSensitive, end: u },
        f
      ),
      c = a.route;
    if (
      (!p &&
        u &&
        n &&
        !r[r.length - 1].route.index &&
        (p = Wd(
          { path: a.relativePath, caseSensitive: a.caseSensitive, end: !1 },
          f
        )),
      !p)
    )
      return null;
    Object.assign(o, p.params),
      s.push({
        params: o,
        pathname: Nr([i, p.pathname]),
        pathnameBase: g2(Nr([i, p.pathnameBase])),
        route: c,
      }),
      p.pathnameBase !== "/" && (i = Nr([i, p.pathnameBase]));
  }
  return s;
}
function Wd(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = h2(e.path, e.caseSensitive, e.end),
    o = t.match(n);
  if (!o) return null;
  let i = o[0],
    s = i.replace(/(.)\/+$/, "$1"),
    l = o.slice(1);
  return {
    params: r.reduce((u, f, p) => {
      let { paramName: c, isOptional: y } = f;
      if (c === "*") {
        let v = l[p] || "";
        s = i.slice(0, i.length - v.length).replace(/(.)\/+$/, "$1");
      }
      const x = l[p];
      return (
        y && !x ? (u[c] = void 0) : (u[c] = (x || "").replace(/%2F/g, "/")), u
      );
    }, {}),
    pathname: i,
    pathnameBase: s,
    pattern: e,
  };
}
function h2(e, t, n) {
  t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Um(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".')
    );
  let r = [],
    o =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (s, l, a) => (
            r.push({ paramName: l, isOptional: a != null }),
            a ? "/?([^\\/]+)?" : "/([^\\/]+)"
          )
        );
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (o += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
      ? (o += "\\/*$")
      : e !== "" && e !== "/" && (o += "(?:(?=\\/|$))"),
    [new RegExp(o, t ? void 0 : "i"), r]
  );
}
function m2(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      Um(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ").")
      ),
      e
    );
  }
}
function Hm(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
const Nr = (e) => e.join("/").replace(/\/\/+/g, "/"),
  g2 = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/");
function v2(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const Qm = ["post", "put", "patch", "delete"];
new Set(Qm);
const y2 = ["get", ...Qm];
new Set(y2);
/**
 * React Router v6.27.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function xs() {
  return (
    (xs = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    xs.apply(this, arguments)
  );
}
const x2 = w.createContext(null),
  w2 = w.createContext(null),
  Km = w.createContext(null),
  Ks = w.createContext(null),
  Ys = w.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  Ym = w.createContext(null);
function Zu() {
  return w.useContext(Ks) != null;
}
function Gm() {
  return Zu() || Be(!1), w.useContext(Ks).location;
}
function b2(e, t) {
  return S2(e, t);
}
function S2(e, t, n, r) {
  Zu() || Be(!1);
  let { navigator: o } = w.useContext(Km),
    { matches: i } = w.useContext(Ys),
    s = i[i.length - 1],
    l = s ? s.params : {};
  s && s.pathname;
  let a = s ? s.pathnameBase : "/";
  s && s.route;
  let u = Gm(),
    f;
  if (t) {
    var p;
    let b = typeof t == "string" ? Qs(t) : t;
    a === "/" || ((p = b.pathname) != null && p.startsWith(a)) || Be(!1),
      (f = b);
  } else f = u;
  let c = f.pathname || "/",
    y = c;
  if (a !== "/") {
    let b = a.replace(/^\//, "").split("/");
    y = "/" + c.replace(/^\//, "").split("/").slice(b.length).join("/");
  }
  let x = n2(e, { pathname: y }),
    v = P2(
      x &&
        x.map((b) =>
          Object.assign({}, b, {
            params: Object.assign({}, l, b.params),
            pathname: Nr([
              a,
              o.encodeLocation
                ? o.encodeLocation(b.pathname).pathname
                : b.pathname,
            ]),
            pathnameBase:
              b.pathnameBase === "/"
                ? a
                : Nr([
                    a,
                    o.encodeLocation
                      ? o.encodeLocation(b.pathnameBase).pathname
                      : b.pathnameBase,
                  ]),
          })
        ),
      i,
      n,
      r
    );
  return t && v
    ? w.createElement(
        Ks.Provider,
        {
          value: {
            location: xs(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              f
            ),
            navigationType: mn.Pop,
          },
        },
        v
      )
    : v;
}
function E2() {
  let e = O2(),
    t = v2(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
      ? e.message
      : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    o = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return w.createElement(
    w.Fragment,
    null,
    w.createElement("h2", null, "Unexpected Application Error!"),
    w.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? w.createElement("pre", { style: o }, n) : null,
    null
  );
}
const C2 = w.createElement(E2, null);
class k2 extends w.Component {
  constructor(t) {
    super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      });
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n
    );
  }
  render() {
    return this.state.error !== void 0
      ? w.createElement(
          Ys.Provider,
          { value: this.props.routeContext },
          w.createElement(Ym.Provider, {
            value: this.state.error,
            children: this.props.component,
          })
        )
      : this.props.children;
  }
}
function N2(e) {
  let { routeContext: t, match: n, children: r } = e,
    o = w.useContext(x2);
  return (
    o &&
      o.static &&
      o.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (o.staticContext._deepestRenderedBoundaryId = n.route.id),
    w.createElement(Ys.Provider, { value: t }, r)
  );
}
function P2(e, t, n, r) {
  var o;
  if (
    (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null)
  ) {
    var i;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if (
      (i = r) != null &&
      i.v7_partialHydration &&
      t.length === 0 &&
      !n.initialized &&
      n.matches.length > 0
    )
      e = n.matches;
    else return null;
  }
  let s = e,
    l = (o = n) == null ? void 0 : o.errors;
  if (l != null) {
    let f = s.findIndex(
      (p) => p.route.id && (l == null ? void 0 : l[p.route.id]) !== void 0
    );
    f >= 0 || Be(!1), (s = s.slice(0, Math.min(s.length, f + 1)));
  }
  let a = !1,
    u = -1;
  if (n && r && r.v7_partialHydration)
    for (let f = 0; f < s.length; f++) {
      let p = s[f];
      if (
        ((p.route.HydrateFallback || p.route.hydrateFallbackElement) && (u = f),
        p.route.id)
      ) {
        let { loaderData: c, errors: y } = n,
          x =
            p.route.loader &&
            c[p.route.id] === void 0 &&
            (!y || y[p.route.id] === void 0);
        if (p.route.lazy || x) {
          (a = !0), u >= 0 ? (s = s.slice(0, u + 1)) : (s = [s[0]]);
          break;
        }
      }
    }
  return s.reduceRight((f, p, c) => {
    let y,
      x = !1,
      v = null,
      b = null;
    n &&
      ((y = l && p.route.id ? l[p.route.id] : void 0),
      (v = p.route.errorElement || C2),
      a &&
        (u < 0 && c === 0
          ? ((x = !0), (b = null))
          : u === c &&
            ((x = !0), (b = p.route.hydrateFallbackElement || null))));
    let m = t.concat(s.slice(0, c + 1)),
      h = () => {
        let g;
        return (
          y
            ? (g = v)
            : x
            ? (g = b)
            : p.route.Component
            ? (g = w.createElement(p.route.Component, null))
            : p.route.element
            ? (g = p.route.element)
            : (g = f),
          w.createElement(N2, {
            match: p,
            routeContext: { outlet: f, matches: m, isDataRoute: n != null },
            children: g,
          })
        );
      };
    return n && (p.route.ErrorBoundary || p.route.errorElement || c === 0)
      ? w.createElement(k2, {
          location: n.location,
          revalidation: n.revalidation,
          component: v,
          error: y,
          children: h(),
          routeContext: { outlet: null, matches: m, isDataRoute: !0 },
        })
      : h();
  }, null);
}
var Fa = (function (e) {
  return (
    (e.UseBlocker = "useBlocker"),
    (e.UseLoaderData = "useLoaderData"),
    (e.UseActionData = "useActionData"),
    (e.UseRouteError = "useRouteError"),
    (e.UseNavigation = "useNavigation"),
    (e.UseRouteLoaderData = "useRouteLoaderData"),
    (e.UseMatches = "useMatches"),
    (e.UseRevalidator = "useRevalidator"),
    (e.UseNavigateStable = "useNavigate"),
    (e.UseRouteId = "useRouteId"),
    e
  );
})(Fa || {});
function T2(e) {
  let t = w.useContext(w2);
  return t || Be(!1), t;
}
function j2(e) {
  let t = w.useContext(Ys);
  return t || Be(!1), t;
}
function R2(e) {
  let t = j2(),
    n = t.matches[t.matches.length - 1];
  return n.route.id || Be(!1), n.route.id;
}
function O2() {
  var e;
  let t = w.useContext(Ym),
    n = T2(Fa.UseRouteError),
    r = R2(Fa.UseRouteError);
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function $a(e) {
  Be(!1);
}
function _2(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: o = mn.Pop,
    navigator: i,
    static: s = !1,
    future: l,
  } = e;
  Zu() && Be(!1);
  let a = t.replace(/^\/*/, "/"),
    u = w.useMemo(
      () => ({
        basename: a,
        navigator: i,
        static: s,
        future: xs({ v7_relativeSplatPath: !1 }, l),
      }),
      [a, l, i, s]
    );
  typeof r == "string" && (r = Qs(r));
  let {
      pathname: f = "/",
      search: p = "",
      hash: c = "",
      state: y = null,
      key: x = "default",
    } = r,
    v = w.useMemo(() => {
      let b = Hm(f, a);
      return b == null
        ? null
        : {
            location: { pathname: b, search: p, hash: c, state: y, key: x },
            navigationType: o,
          };
    }, [a, f, p, c, y, x, o]);
  return v == null
    ? null
    : w.createElement(
        Km.Provider,
        { value: u },
        w.createElement(Ks.Provider, { children: n, value: v })
      );
}
function A2(e) {
  let { children: t, location: n } = e;
  return b2(Ua(t), n);
}
new Promise(() => {});
function Ua(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    w.Children.forEach(e, (r, o) => {
      if (!w.isValidElement(r)) return;
      let i = [...t, o];
      if (r.type === w.Fragment) {
        n.push.apply(n, Ua(r.props.children, i));
        return;
      }
      r.type !== $a && Be(!1), !r.props.index || !r.props.children || Be(!1);
      let s = {
        id: r.props.id || i.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      r.props.children && (s.children = Ua(r.props.children, i)), n.push(s);
    }),
    n
  );
}
/**
 * React Router DOM v6.27.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ const M2 = "6";
try {
  window.__reactRouterVersion = M2;
} catch {}
const L2 = "startTransition",
  Hd = x0[L2];
function I2(e) {
  let { basename: t, children: n, future: r, window: o } = e,
    i = w.useRef();
  i.current == null && (i.current = Jw({ window: o, v5Compat: !0 }));
  let s = i.current,
    [l, a] = w.useState({ action: s.action, location: s.location }),
    { v7_startTransition: u } = r || {},
    f = w.useCallback(
      (p) => {
        u && Hd ? Hd(() => a(p)) : a(p);
      },
      [a, u]
    );
  return (
    w.useLayoutEffect(() => s.listen(f), [s, f]),
    w.createElement(_2, {
      basename: t,
      children: n,
      location: l.location,
      navigationType: l.action,
      navigator: s,
      future: r,
    })
  );
}
var Qd;
(function (e) {
  (e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState");
})(Qd || (Qd = {}));
var Kd;
(function (e) {
  (e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration");
})(Kd || (Kd = {}));
const D2 = () => {
    const [e, t] = w.useState(!1),
      [n, r] = w.useState(!1);
    w.useEffect(() => {
      const i = () => {
        t(window.scrollY > 20);
      };
      return (
        window.addEventListener("scroll", i),
        () => window.removeEventListener("scroll", i)
      );
    }, []);
    const o = (i) => {
      const s = document.getElementById(i);
      s == null || s.scrollIntoView({ behavior: "smooth" }), r(!1);
    };
    return d.jsx("header", {
      className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        e ? "bg-white/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`,
      children: d.jsxs("div", {
        className: "container mx-auto px-4 sm:px-6 lg:px-8",
        children: [
          d.jsxs("div", {
            className: "flex items-center justify-between h-16",
            children: [
              d.jsxs("div", {
                className: "flex items-center space-x-2",
                children: [
                  d.jsx("div", {
                    className:
                      "w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center",
                    children: d.jsx("span", {
                      className: "text-white font-bold text-lg",
                      children: "J",
                    }),
                  }),
                  d.jsx("span", {
                    className:
                      "text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                    children: "Jelly Labs",
                  }),
                ],
              }),
              d.jsxs("nav", {
                className: "hidden md:flex items-center space-x-8",
                children: [
                  d.jsx("button", {
                    onClick: () => o("hero"),
                    className:
                      "text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium",
                    children: "Home",
                  }),
                  d.jsx("button", {
                    onClick: () => o("services"),
                    className:
                      "text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium",
                    children: "Services",
                  }),
                  d.jsx("button", {
                    onClick: () => o("about"),
                    className:
                      "text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium",
                    children: "About",
                  }),
                  d.jsx("button", {
                    onClick: () => o("contact"),
                    className:
                      "text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium",
                    children: "Contact",
                  }),
                ],
              }),
              d.jsx("button", {
                onClick: () => r(!n),
                className:
                  "md:hidden p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white",
                children: n ? d.jsx(qh, { size: 20 }) : d.jsx(Iy, { size: 20 }),
              }),
            ],
          }),
          n &&
            d.jsx("div", {
              className:
                "md:hidden absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg rounded-b-2xl border-t border-gray-100",
              children: d.jsxs("nav", {
                className: "px-4 py-6 space-y-4",
                children: [
                  d.jsx("button", {
                    onClick: () => o("hero"),
                    className:
                      "block w-full text-left text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium py-2",
                    children: "Home",
                  }),
                  d.jsx("button", {
                    onClick: () => o("services"),
                    className:
                      "block w-full text-left text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium py-2",
                    children: "Services",
                  }),
                  d.jsx("button", {
                    onClick: () => o("about"),
                    className:
                      "block w-full text-left text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium py-2",
                    children: "About",
                  }),
                  d.jsx("button", {
                    onClick: () => o("contact"),
                    className:
                      "block w-full text-left text-gray-700 hover:text-purple-600 transition-colors duration-200 font-medium py-2",
                    children: "Contact",
                  }),
                ],
              }),
            }),
        ],
      }),
    });
  },
  z2 = () => {
    const e = (t) => {
      const n = document.getElementById(t);
      n == null || n.scrollIntoView({ behavior: "smooth" });
    };
    return d.jsxs("section", {
      id: "hero",
      className:
        "relative min-h-screen flex items-center justify-center pt-16 overflow-hidden",
      children: [
        d.jsxs("div", {
          className: "absolute inset-0 overflow-hidden",
          children: [
            d.jsx("div", {
              className:
                "absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-3xl animate-pulse",
            }),
            d.jsx("div", {
              className:
                "absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000",
            }),
            d.jsx("div", {
              className:
                "absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-r from-pink-400/25 to-blue-400/25 rounded-full blur-3xl animate-pulse delay-2000",
            }),
          ],
        }),
        d.jsx("div", {
          className: "container mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
          children: d.jsxs("div", {
            className: "text-center max-w-4xl mx-auto",
            children: [
              d.jsx("div", {
                className:
                  "inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-purple-200 mb-8 shadow-lg",
                children: d.jsx("span", {
                  className:
                    "text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                  children: "✨ Trusted by 200+ Companies Worldwide",
                }),
              }),
              d.jsxs("h1", {
                className:
                  "text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight",
                children: [
                  "Future-Proof",
                  " ",
                  d.jsx("span", {
                    className:
                      "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent",
                    children: "IT Solutions",
                  }),
                  ",",
                  d.jsx("br", {}),
                  "Built with Care",
                ],
              }),
              d.jsx("p", {
                className:
                  "text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed",
                children:
                  "From startups to enterprises, we deliver smart tech that scales. Transform your vision into reality with our cutting-edge solutions.",
              }),
              d.jsxs("div", {
                className:
                  "flex flex-col sm:flex-row gap-4 justify-center items-center",
                children: [
                  d.jsxs("button", {
                    onClick: () => e("contact"),
                    className:
                      "group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300",
                    children: [
                      "Get a Free Consultation",
                      d.jsx(fs, {
                        className:
                          "ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200",
                      }),
                    ],
                  }),
                  d.jsx("button", {
                    onClick: () => e("services"),
                    className:
                      "inline-flex items-center px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-700 font-semibold rounded-full border border-gray-200 hover:bg-white hover:shadow-lg transition-all duration-300",
                    children: "Explore Services",
                  }),
                ],
              }),
              d.jsxs("div", {
                className:
                  "grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-gray-200/50",
                children: [
                  d.jsxs("div", {
                    className: "text-center",
                    children: [
                      d.jsx("div", {
                        className:
                          "text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2",
                        children: "200+",
                      }),
                      d.jsx("div", {
                        className: "text-sm text-gray-600",
                        children: "Happy Clients",
                      }),
                    ],
                  }),
                  d.jsxs("div", {
                    className: "text-center",
                    children: [
                      d.jsx("div", {
                        className:
                          "text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2",
                        children: "500+",
                      }),
                      d.jsx("div", {
                        className: "text-sm text-gray-600",
                        children: "Projects Delivered",
                      }),
                    ],
                  }),
                  d.jsxs("div", {
                    className: "text-center",
                    children: [
                      d.jsx("div", {
                        className:
                          "text-3xl font-bold bg-gradient-to-r from-pink-600 to-blue-600 bg-clip-text text-transparent mb-2",
                        children: "24/7",
                      }),
                      d.jsx("div", {
                        className: "text-sm text-gray-600",
                        children: "Support Available",
                      }),
                    ],
                  }),
                  d.jsxs("div", {
                    className: "text-center",
                    children: [
                      d.jsx("div", {
                        className:
                          "text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2",
                        children: "99%",
                      }),
                      d.jsx("div", {
                        className: "text-sm text-gray-600",
                        children: "Client Satisfaction",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    });
  },
  F2 = () => {
    const e = [
      {
        icon: Ay,
        title: "Custom Software Development",
        description:
          "Tailored software solutions that perfectly fit your business needs and scale with your growth.",
        features: [
          "Full-stack development",
          "API integration",
          "Legacy system modernization",
        ],
      },
      {
        icon: _y,
        title: "Cloud Infrastructure & DevOps",
        description:
          "Scalable cloud architecture and automated deployment pipelines for maximum efficiency.",
        features: [
          "AWS/Azure/GCP",
          "CI/CD pipelines",
          "Infrastructure as Code",
        ],
      },
      {
        icon: Oy,
        title: "AI & Machine Learning Solutions",
        description:
          "Intelligent automation and data-driven insights to transform your business operations.",
        features: [
          "Predictive analytics",
          "Natural language processing",
          "Computer vision",
        ],
      },
      {
        icon: $y,
        title: "Web & Mobile App Development",
        description:
          "Beautiful, responsive applications that deliver exceptional user experiences across all devices.",
        features: [
          "React/React Native",
          "Progressive Web Apps",
          "Cross-platform solutions",
        ],
      },
      {
        icon: Fy,
        title: "IT Consulting & Support",
        description:
          "Strategic technology guidance and reliable support to keep your systems running smoothly.",
        features: ["Technology strategy", "Security audits", "24/7 monitoring"],
      },
    ];
    return d.jsxs("section", {
      id: "services",
      className: "py-20 relative overflow-hidden",
      children: [
        d.jsx("div", {
          className:
            "absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-200/30 to-transparent rounded-full blur-3xl",
        }),
        d.jsx("div", {
          className:
            "absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-200/30 to-transparent rounded-full blur-3xl",
        }),
        d.jsxs("div", {
          className: "container mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
          children: [
            d.jsxs("div", {
              className: "text-center mb-16",
              children: [
                d.jsxs("h2", {
                  className:
                    "text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6",
                  children: [
                    "Our",
                    " ",
                    d.jsx("span", {
                      className:
                        "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                      children: "Services",
                    }),
                  ],
                }),
                d.jsx("p", {
                  className: "text-xl text-gray-600 max-w-3xl mx-auto",
                  children:
                    "We offer comprehensive IT solutions designed to accelerate your digital transformation and drive sustainable growth.",
                }),
              ],
            }),
            d.jsx("div", {
              className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
              children: e.map((t, n) =>
                d.jsxs(
                  "div",
                  {
                    className:
                      "group bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 hover:border-purple-300 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2",
                    children: [
                      d.jsx("div", {
                        className:
                          "w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300",
                        children: d.jsx(t.icon, {
                          className: "w-8 h-8 text-white",
                        }),
                      }),
                      d.jsx("h3", {
                        className:
                          "text-xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300",
                        children: t.title,
                      }),
                      d.jsx("p", {
                        className: "text-gray-600 mb-6 leading-relaxed",
                        children: t.description,
                      }),
                      d.jsx("ul", {
                        className: "space-y-2 mb-6",
                        children: t.features.map((r, o) =>
                          d.jsxs(
                            "li",
                            {
                              className:
                                "flex items-center text-sm text-gray-600",
                              children: [
                                d.jsx("div", {
                                  className:
                                    "w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mr-3",
                                }),
                                r,
                              ],
                            },
                            o
                          )
                        ),
                      }),
                      d.jsxs("button", {
                        className:
                          "group/btn inline-flex items-center text-purple-600 font-medium hover:text-purple-700 transition-colors duration-200",
                        children: [
                          "Learn More",
                          d.jsx(fs, {
                            className:
                              "ml-1 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200",
                          }),
                        ],
                      }),
                    ],
                  },
                  t.title
                )
              ),
            }),
            d.jsx("div", {
              className: "text-center mt-16",
              children: d.jsxs("div", {
                className:
                  "inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer",
                children: [
                  d.jsx("span", {
                    children: "Ready to transform your business?",
                  }),
                  d.jsx(fs, { className: "ml-2 w-5 h-5" }),
                ],
              }),
            }),
          ],
        }),
      ],
    });
  },
  $2 = () => {
    const e = [
      {
        icon: By,
        title: "Innovation-Driven",
        description:
          "We stay ahead of technology trends to deliver cutting-edge solutions.",
      },
      {
        icon: Vy,
        title: "Client-Centric",
        description:
          "Your success is our priority. We build lasting partnerships, not just projects.",
      },
      {
        icon: Ry,
        title: "Quality Excellence",
        description:
          "Rigorous testing and best practices ensure every solution meets the highest standards.",
      },
      {
        icon: Gh,
        title: "Built with Care",
        description:
          "Every line of code is crafted with attention to detail and genuine passion.",
      },
    ];
    return d.jsxs("section", {
      id: "about",
      className: "py-20 bg-white/50 backdrop-blur-sm relative overflow-hidden",
      children: [
        d.jsx("div", {
          className:
            "absolute top-1/4 left-0 w-72 h-72 bg-gradient-to-r from-pink-300/20 to-purple-300/20 rounded-full blur-3xl",
        }),
        d.jsx("div", {
          className:
            "absolute bottom-1/4 right-0 w-80 h-80 bg-gradient-to-l from-blue-300/20 to-purple-300/20 rounded-full blur-3xl",
        }),
        d.jsxs("div", {
          className: "container mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
          children: [
            d.jsxs("div", {
              className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
              children: [
                d.jsxs("div", {
                  children: [
                    d.jsxs("h2", {
                      className:
                        "text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6",
                      children: [
                        "About",
                        " ",
                        d.jsx("span", {
                          className:
                            "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                          children: "Jelly Labs",
                        }),
                      ],
                    }),
                    d.jsx("p", {
                      className: "text-lg text-gray-600 mb-8 leading-relaxed",
                      children:
                        "Founded with a vision to democratize technology, Jelly Labs has been at the forefront of digital innovation for over a decade. We believe that great technology should be accessible, reliable, and transformative.",
                    }),
                    d.jsx("p", {
                      className: "text-lg text-gray-600 mb-8 leading-relaxed",
                      children:
                        "Our team of passionate developers, designers, and strategists work collaboratively to turn complex challenges into elegant solutions. We're not just a service provider – we're your technology partner on the journey to digital excellence.",
                    }),
                    d.jsxs("div", {
                      className: "grid grid-cols-2 gap-6 mb-8",
                      children: [
                        d.jsxs("div", {
                          children: [
                            d.jsx("div", {
                              className:
                                "text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2",
                              children: "10+",
                            }),
                            d.jsx("div", {
                              className: "text-sm text-gray-600",
                              children: "Years of Excellence",
                            }),
                          ],
                        }),
                        d.jsxs("div", {
                          children: [
                            d.jsx("div", {
                              className:
                                "text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2",
                              children: "50+",
                            }),
                            d.jsx("div", {
                              className: "text-sm text-gray-600",
                              children: "Expert Team Members",
                            }),
                          ],
                        }),
                        d.jsxs("div", {
                          children: [
                            d.jsx("div", {
                              className:
                                "text-3xl font-bold bg-gradient-to-r from-pink-600 to-blue-600 bg-clip-text text-transparent mb-2",
                              children: "15+",
                            }),
                            d.jsx("div", {
                              className: "text-sm text-gray-600",
                              children: "Industries Served",
                            }),
                          ],
                        }),
                        d.jsxs("div", {
                          children: [
                            d.jsx("div", {
                              className:
                                "text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2",
                              children: "98%",
                            }),
                            d.jsx("div", {
                              className: "text-sm text-gray-600",
                              children: "Project Success Rate",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                d.jsx("div", {
                  className: "relative",
                  children: d.jsxs("div", {
                    className:
                      "relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 shadow-2xl",
                    children: [
                      d.jsx("img", {
                        src: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                        alt: "Team collaboration",
                        className:
                          "w-full h-80 object-cover rounded-2xl shadow-lg",
                      }),
                      d.jsx("div", {
                        className:
                          "absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-60",
                      }),
                      d.jsx("div", {
                        className:
                          "absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl opacity-60",
                      }),
                    ],
                  }),
                }),
              ],
            }),
            d.jsxs("div", {
              className: "mt-20",
              children: [
                d.jsxs("h3", {
                  className:
                    "text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12",
                  children: [
                    "Our",
                    " ",
                    d.jsx("span", {
                      className:
                        "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                      children: "Core Values",
                    }),
                  ],
                }),
                d.jsx("div", {
                  className:
                    "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
                  children: e.map((t, n) =>
                    d.jsxs(
                      "div",
                      {
                        className:
                          "text-center group hover:scale-105 transition-transform duration-300",
                        children: [
                          d.jsx("div", {
                            className:
                              "w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-xl transition-shadow duration-300",
                            children: d.jsx(t.icon, {
                              className: "w-8 h-8 text-white",
                            }),
                          }),
                          d.jsx("h4", {
                            className:
                              "text-lg font-semibold text-gray-900 mb-3",
                            children: t.title,
                          }),
                          d.jsx("p", {
                            className: "text-gray-600 text-sm leading-relaxed",
                            children: t.description,
                          }),
                        ],
                      },
                      t.title
                    )
                  ),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  U2 = () => {
    var i, s;
    const [e, t] = w.useState(0),
      n = [
        {
          name: "Sarah Chen",
          position: "CTO, TechStart Inc.",
          company: "TechStart Inc.",
          content:
            "Jelly Labs transformed our outdated systems into a modern, scalable platform. Their attention to detail and technical expertise exceeded our expectations. The team truly understands what it means to deliver quality.",
          rating: 5,
          avatar: "./public/19636.jpg",
        },
        {
          name: "Michael Rodriguez",
          position: "Founder, GrowthCo",
          company: "GrowthCo",
          content:
            "Working with Jelly Labs was a game-changer for our startup. They didn't just build our app – they became strategic partners who helped us navigate complex technical decisions. Highly recommended!",
          rating: 5,
          avatar:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
        },
        {
          name: "Emily Watson",
          position: "VP of Operations, RetailMax",
          company: "RetailMax",
          content:
            "The AI solutions developed by Jelly Labs have revolutionized our inventory management. We've seen a 40% improvement in efficiency and significant cost savings. Their team is incredibly knowledgeable and responsive.",
          rating: 5,
          avatar:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
        },
        {
          name: "David Kim",
          position: "IT Director, FinanceFirst",
          company: "FinanceFirst",
          content:
            "Jelly Labs migrated our entire infrastructure to the cloud seamlessly. Zero downtime, enhanced security, and improved performance. They truly live up to their promise of future-proof solutions.",
          rating: 5,
          avatar:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
        },
      ];
    w.useEffect(() => {
      const l = setInterval(() => {
        t((a) => (a + 1) % n.length);
      }, 5e3);
      return () => clearInterval(l);
    }, [n.length]);
    const r = () => {
        t((l) => (l === 0 ? n.length - 1 : l - 1));
      },
      o = () => {
        t((l) => (l + 1) % n.length);
      };
    return d.jsxs("section", {
      className: "py-20 relative overflow-hidden",
      children: [
        d.jsx("div", {
          className:
            "absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl",
        }),
        d.jsx("div", {
          className:
            "absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-l from-pink-200/20 to-purple-200/20 rounded-full blur-3xl",
        }),
        d.jsxs("div", {
          className: "container mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
          children: [
            d.jsxs("div", {
              className: "text-center mb-16",
              children: [
                d.jsxs("h2", {
                  className:
                    "text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6",
                  children: [
                    "What Our",
                    " ",
                    d.jsx("span", {
                      className:
                        "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                      children: "Clients Say",
                    }),
                  ],
                }),
                d.jsx("p", {
                  className: "text-xl text-gray-600 max-w-3xl mx-auto",
                  children:
                    "Don't just take our word for it. Hear from the companies we've helped transform their technology and accelerate their growth.",
                }),
              ],
            }),
            d.jsxs("div", {
              className: "relative max-w-4xl mx-auto",
              children: [
                d.jsx("div", {
                  className:
                    "bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-200/50",
                  children: d.jsxs("div", {
                    className: "flex flex-col items-center text-center",
                    children: [
                      d.jsx("div", {
                        className: "flex items-center mb-6",
                        children: [...Array(n[e].rating)].map((l, a) =>
                          d.jsx(
                            Uy,
                            {
                              className: "w-5 h-5 text-yellow-400 fill-current",
                            },
                            a
                          )
                        ),
                      }),
                      d.jsxs("blockquote", {
                        className:
                          "text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 italic",
                        children: ['"', n[e].content, '"'],
                      }),
                      d.jsxs("div", {
                        className: "flex flex-col items-center",
                        children: [
                          d.jsx("div", {
                            className:
                              "w-20 h-20 p-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 mb-4",
                            children: d.jsx("img", {
                              src:
                                (i = n == null ? void 0 : n[e]) == null
                                  ? void 0
                                  : i.avatar,
                              alt:
                                ((s = n == null ? void 0 : n[e]) == null
                                  ? void 0
                                  : s.name) || "Avatar",
                              className:
                                "w-full h-full object-cover rounded-full",
                            }),
                          }),
                          d.jsx("h4", {
                            className:
                              "text-lg font-semibold text-gray-900 mb-1",
                            children: n[e].name,
                          }),
                          d.jsx("p", {
                            className: "text-gray-600",
                            children: n[e].position,
                          }),
                          d.jsx("p", {
                            className: "text-sm text-purple-600 font-medium",
                            children: n[e].company,
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                d.jsx("button", {
                  onClick: r,
                  className:
                    "absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-gray-200/50 flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300",
                  children: d.jsx(jy, { className: "w-5 h-5 text-gray-600" }),
                }),
                d.jsx("button", {
                  onClick: o,
                  className:
                    "absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-gray-200/50 flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300",
                  children: d.jsx(fs, { className: "w-5 h-5 text-gray-600" }),
                }),
                d.jsx("div", {
                  className: "flex justify-center mt-8 space-x-2",
                  children: n.map((l, a) =>
                    d.jsx(
                      "button",
                      {
                        onClick: () => t(a),
                        className: `w-3 h-3 rounded-full transition-all duration-300 ${
                          a === e
                            ? "bg-gradient-to-r from-blue-500 to-purple-600 scale-125"
                            : "bg-gray-300 hover:bg-gray-400"
                        }`,
                      },
                      a
                    )
                  ),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  B2 = () => {
    const { toast: e } = yh(),
      [t, n] = w.useState({ name: "", email: "", company: "", message: "" }),
      r = (i) => {
        const { name: s, value: l } = i.target;
        n((a) => ({ ...a, [s]: l }));
      },
      o = (i) => {
        if ((i.preventDefault(), !t.name || !t.email || !t.message)) {
          e({
            title: "Missing Information",
            description: "Please fill in all required fields.",
            variant: "destructive",
          });
          return;
        }
        e({
          title: "Message Sent!",
          description:
            "Thank you for your inquiry. We'll get back to you within 24 hours.",
        }),
          n({ name: "", email: "", company: "", message: "" });
      };
    return d.jsxs("section", {
      id: "contact",
      className: "py-20 bg-white/50 backdrop-blur-sm relative overflow-hidden",
      children: [
        d.jsx("div", {
          className:
            "absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-200/30 to-transparent rounded-full blur-3xl",
        }),
        d.jsx("div", {
          className:
            "absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-r from-blue-200/30 to-transparent rounded-full blur-3xl",
        }),
        d.jsxs("div", {
          className: "container mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
          children: [
            d.jsxs("div", {
              className: "text-center mb-16",
              children: [
                d.jsxs("h2", {
                  className:
                    "text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6",
                  children: [
                    "Let's",
                    " ",
                    d.jsx("span", {
                      className:
                        "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                      children: "Connect",
                    }),
                  ],
                }),
                d.jsx("p", {
                  className: "text-xl text-gray-600 max-w-3xl mx-auto",
                  children:
                    "Ready to transform your business with cutting-edge technology? Get in touch and let's discuss how we can help you achieve your goals.",
                }),
              ],
            }),
            d.jsxs("div", {
              className: "grid grid-cols-1 lg:grid-cols-2 gap-16",
              children: [
                d.jsxs("div", {
                  children: [
                    d.jsx("h3", {
                      className: "text-2xl font-bold text-gray-900 mb-8",
                      children: "Get in Touch",
                    }),
                    d.jsxs("div", {
                      className: "space-y-6 mb-8",
                      children: [
                        d.jsxs("div", {
                          className: "flex items-center",
                          children: [
                            d.jsx("div", {
                              className:
                                "w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4",
                              children: d.jsx(My, {
                                className: "w-6 h-6 text-white",
                              }),
                            }),
                            d.jsxs("div", {
                              children: [
                                d.jsx("h4", {
                                  className: "font-semibold text-gray-900",
                                  children: "Email",
                                }),
                                d.jsx("p", {
                                  className: "text-gray-600",
                                  children: "hello@jellylabs.com",
                                }),
                              ],
                            }),
                          ],
                        }),
                        d.jsxs("div", {
                          className: "flex items-center",
                          children: [
                            d.jsx("div", {
                              className:
                                "w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mr-4",
                              children: d.jsx(Dy, {
                                className: "w-6 h-6 text-white",
                              }),
                            }),
                            d.jsxs("div", {
                              children: [
                                d.jsx("h4", {
                                  className: "font-semibold text-gray-900",
                                  children: "Phone",
                                }),
                                d.jsx("p", {
                                  className: "text-gray-600",
                                  children: "+1 (555) 123-4567",
                                }),
                              ],
                            }),
                          ],
                        }),
                        d.jsxs("div", {
                          className: "flex items-center",
                          children: [
                            d.jsx("div", {
                              className:
                                "w-12 h-12 bg-gradient-to-r from-pink-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4",
                              children: d.jsx(Ly, {
                                className: "w-6 h-6 text-white",
                              }),
                            }),
                            d.jsxs("div", {
                              children: [
                                d.jsx("h4", {
                                  className: "font-semibold text-gray-900",
                                  children: "Office",
                                }),
                                d.jsx("p", {
                                  className: "text-gray-600",
                                  children:
                                    "123 Innovation Drive, Tech City, TC 12345",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    d.jsxs("div", {
                      className:
                        "bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-purple-100",
                      children: [
                        d.jsx("h4", {
                          className: "font-semibold text-gray-900 mb-3",
                          children: "Why Choose Jelly Labs?",
                        }),
                        d.jsxs("ul", {
                          className: "space-y-2 text-gray-600 text-sm",
                          children: [
                            d.jsxs("li", {
                              className: "flex items-center",
                              children: [
                                d.jsx("div", {
                                  className:
                                    "w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mr-3",
                                }),
                                "Free initial consultation and project assessment",
                              ],
                            }),
                            d.jsxs("li", {
                              className: "flex items-center",
                              children: [
                                d.jsx("div", {
                                  className:
                                    "w-1.5 h-1.5 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full mr-3",
                                }),
                                "Transparent pricing with no hidden costs",
                              ],
                            }),
                            d.jsxs("li", {
                              className: "flex items-center",
                              children: [
                                d.jsx("div", {
                                  className:
                                    "w-1.5 h-1.5 bg-gradient-to-r from-pink-500 to-blue-600 rounded-full mr-3",
                                }),
                                "Dedicated project manager for seamless communication",
                              ],
                            }),
                            d.jsxs("li", {
                              className: "flex items-center",
                              children: [
                                d.jsx("div", {
                                  className:
                                    "w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mr-3",
                                }),
                                "Ongoing support and maintenance included",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                d.jsx("div", {
                  children: d.jsxs("form", {
                    onSubmit: o,
                    className:
                      "bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-gray-200/50",
                    children: [
                      d.jsx("h3", {
                        className: "text-2xl font-bold text-gray-900 mb-6",
                        children: "Send us a Message",
                      }),
                      d.jsxs("div", {
                        className: "space-y-6",
                        children: [
                          d.jsxs("div", {
                            children: [
                              d.jsx("label", {
                                htmlFor: "name",
                                className:
                                  "block text-sm font-medium text-gray-700 mb-2",
                                children: "Full Name *",
                              }),
                              d.jsx("input", {
                                type: "text",
                                id: "name",
                                name: "name",
                                value: t.name,
                                onChange: r,
                                required: !0,
                                className:
                                  "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300",
                                placeholder: "Your full name",
                              }),
                            ],
                          }),
                          d.jsxs("div", {
                            children: [
                              d.jsx("label", {
                                htmlFor: "email",
                                className:
                                  "block text-sm font-medium text-gray-700 mb-2",
                                children: "Email Address *",
                              }),
                              d.jsx("input", {
                                type: "email",
                                id: "email",
                                name: "email",
                                value: t.email,
                                onChange: r,
                                required: !0,
                                className:
                                  "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300",
                                placeholder: "your@email.com",
                              }),
                            ],
                          }),
                          d.jsxs("div", {
                            children: [
                              d.jsx("label", {
                                htmlFor: "company",
                                className:
                                  "block text-sm font-medium text-gray-700 mb-2",
                                children: "Company",
                              }),
                              d.jsx("input", {
                                type: "text",
                                id: "company",
                                name: "company",
                                value: t.company,
                                onChange: r,
                                className:
                                  "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300",
                                placeholder: "Your company name",
                              }),
                            ],
                          }),
                          d.jsxs("div", {
                            children: [
                              d.jsx("label", {
                                htmlFor: "message",
                                className:
                                  "block text-sm font-medium text-gray-700 mb-2",
                                children: "Message *",
                              }),
                              d.jsx("textarea", {
                                id: "message",
                                name: "message",
                                value: t.message,
                                onChange: r,
                                required: !0,
                                rows: 5,
                                className:
                                  "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300",
                                placeholder: "Tell us about your project...",
                              }),
                            ],
                          }),
                          d.jsxs("button", {
                            type: "submit",
                            className:
                              "w-full inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300",
                            children: [
                              "Send Message",
                              d.jsx(zy, { className: "ml-2 w-5 h-5" }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  V2 = () => {
    const e = new Date().getFullYear();
    return d.jsxs("footer", {
      className:
        "bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12 relative overflow-hidden",
      children: [
        d.jsx("div", {
          className:
            "absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full blur-3xl",
        }),
        d.jsx("div", {
          className:
            "absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-l from-purple-600/10 to-pink-600/10 rounded-full blur-3xl",
        }),
        d.jsxs("div", {
          className: "container mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
          children: [
            d.jsxs("div", {
              className:
                "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8",
              children: [
                d.jsxs("div", {
                  children: [
                    d.jsxs("div", {
                      className: "flex items-center space-x-2 mb-4",
                      children: [
                        d.jsx("div", {
                          className:
                            "w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center",
                          children: d.jsx("span", {
                            className: "text-white font-bold text-lg",
                            children: "J",
                          }),
                        }),
                        d.jsx("span", {
                          className:
                            "text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent",
                          children: "Jelly Labs",
                        }),
                      ],
                    }),
                    d.jsx("p", {
                      className: "text-gray-300 text-sm leading-relaxed mb-4",
                      children:
                        "Future-proof IT solutions built with care. We transform visions into reality with cutting-edge technology and innovative approaches.",
                    }),
                    d.jsxs("div", {
                      className: "flex items-center text-sm text-gray-400",
                      children: [
                        d.jsx("span", { children: "Made with" }),
                        d.jsx(Gh, {
                          className: "w-4 h-4 mx-1 text-red-400 fill-current",
                        }),
                        d.jsx("span", { children: "for innovation" }),
                      ],
                    }),
                  ],
                }),
                d.jsxs("div", {
                  children: [
                    d.jsx("h3", {
                      className: "text-lg font-semibold mb-4",
                      children: "Services",
                    }),
                    d.jsxs("ul", {
                      className: "space-y-2 text-sm text-gray-300",
                      children: [
                        d.jsx("li", {
                          children: d.jsx("a", {
                            href: "#",
                            className:
                              "hover:text-purple-400 transition-colors duration-200",
                            children: "Custom Software Development",
                          }),
                        }),
                        d.jsx("li", {
                          children: d.jsx("a", {
                            href: "#",
                            className:
                              "hover:text-purple-400 transition-colors duration-200",
                            children: "Cloud Infrastructure & DevOps",
                          }),
                        }),
                        d.jsx("li", {
                          children: d.jsx("a", {
                            href: "#",
                            className:
                              "hover:text-purple-400 transition-colors duration-200",
                            children: "AI & Machine Learning",
                          }),
                        }),
                        d.jsx("li", {
                          children: d.jsx("a", {
                            href: "#",
                            className:
                              "hover:text-purple-400 transition-colors duration-200",
                            children: "Web & Mobile Development",
                          }),
                        }),
                        d.jsx("li", {
                          children: d.jsx("a", {
                            href: "#",
                            className:
                              "hover:text-purple-400 transition-colors duration-200",
                            children: "IT Consulting & Support",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                d.jsxs("div", {
                  children: [
                    d.jsx("h3", {
                      className: "text-lg font-semibold mb-4",
                      children: "Company",
                    }),
                    d.jsxs("ul", {
                      className: "space-y-2 text-sm text-gray-300",
                      children: [
                        d.jsx("li", {
                          children: d.jsx("a", {
                            href: "#about",
                            className:
                              "hover:text-purple-400 transition-colors duration-200",
                            children: "About Us",
                          }),
                        }),
                        d.jsx("li", {
                          children: d.jsx("a", {
                            href: "#",
                            className:
                              "hover:text-purple-400 transition-colors duration-200",
                            children: "Our Team",
                          }),
                        }),
                        d.jsx("li", {
                          children: d.jsx("a", {
                            href: "#",
                            className:
                              "hover:text-purple-400 transition-colors duration-200",
                            children: "Careers",
                          }),
                        }),
                        d.jsx("li", {
                          children: d.jsx("a", {
                            href: "#",
                            className:
                              "hover:text-purple-400 transition-colors duration-200",
                            children: "Case Studies",
                          }),
                        }),
                        d.jsx("li", {
                          children: d.jsx("a", {
                            href: "#",
                            className:
                              "hover:text-purple-400 transition-colors duration-200",
                            children: "Blog",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                d.jsxs("div", {
                  children: [
                    d.jsx("h3", {
                      className: "text-lg font-semibold mb-4",
                      children: "Contact",
                    }),
                    d.jsxs("ul", {
                      className: "space-y-2 text-sm text-gray-300",
                      children: [
                        d.jsx("li", { children: "hello@jellylabs.com" }),
                        d.jsx("li", { children: "+1 (555) 123-4567" }),
                        d.jsxs("li", {
                          children: [
                            "123 Innovation Drive",
                            d.jsx("br", {}),
                            "Tech City, TC 12345",
                          ],
                        }),
                      ],
                    }),
                    d.jsx("div", {
                      className: "mt-4",
                      children: d.jsx("a", {
                        href: "#contact",
                        className:
                          "inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300",
                        children: "Get Free Consultation",
                      }),
                    }),
                  ],
                }),
              ],
            }),
            d.jsxs("div", {
              className:
                "border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center",
              children: [
                d.jsxs("p", {
                  className: "text-sm text-gray-400 mb-4 md:mb-0",
                  children: ["© ", e, " Jelly Labs. All rights reserved."],
                }),
                d.jsxs("div", {
                  className: "flex space-x-6 text-sm text-gray-400",
                  children: [
                    d.jsx("a", {
                      href: "#",
                      className:
                        "hover:text-purple-400 transition-colors duration-200",
                      children: "Privacy Policy",
                    }),
                    d.jsx("a", {
                      href: "#",
                      className:
                        "hover:text-purple-400 transition-colors duration-200",
                      children: "Terms of Service",
                    }),
                    d.jsx("a", {
                      href: "#",
                      className:
                        "hover:text-purple-400 transition-colors duration-200",
                      children: "Cookie Policy",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  W2 = () =>
    d.jsxs("div", {
      className:
        "min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50",
      children: [
        d.jsx(D2, {}),
        d.jsx(z2, {}),
        d.jsx(F2, {}),
        d.jsx($2, {}),
        d.jsx(U2, {}),
        d.jsx(B2, {}),
        d.jsx(V2, {}),
      ],
    }),
  H2 = () => {
    const e = Gm();
    return (
      w.useEffect(() => {
        console.error(
          "404 Error: User attempted to access non-existent route:",
          e.pathname
        );
      }, [e.pathname]),
      d.jsx("div", {
        className: "min-h-screen flex items-center justify-center bg-gray-100",
        children: d.jsxs("div", {
          className: "text-center",
          children: [
            d.jsx("h1", {
              className: "text-4xl font-bold mb-4",
              children: "404",
            }),
            d.jsx("p", {
              className: "text-xl text-gray-600 mb-4",
              children: "Oops! Page not found",
            }),
            d.jsx("a", {
              href: "/",
              className: "text-blue-500 hover:text-blue-700 underline",
              children: "Return to Home",
            }),
          ],
        }),
      })
    );
  },
  Q2 = new qw(),
  K2 = () =>
    d.jsx(Zw, {
      client: Q2,
      children: d.jsxs(Pw, {
        children: [
          d.jsx(kx, {}),
          d.jsx(e1, {}),
          d.jsx(I2, {
            children: d.jsxs(A2, {
              children: [
                d.jsx($a, { path: "/", element: d.jsx(W2, {}) }),
                d.jsx($a, { path: "*", element: d.jsx(H2, {}) }),
              ],
            }),
          }),
        ],
      }),
    });
vh(document.getElementById("root")).render(d.jsx(K2, {}));
