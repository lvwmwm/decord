// Module ID: 16328
// Function ID: 16329
// Dependencies: [16292, 16267, 16329, 16283, 16330, 16312, 16290, 16323]

// Module 16328
import _mod16267 from "module_16267" /* 16267 */;
import _mod16283 from "module_16283" /* 16283 */;
import _mod16292 from "module_16292" /* 16292 */;
import _mod16312 from "module_16312" /* 16312 */;
import _mod16323 from "module_16323" /* 16323 */;
import _mod16329 from "module_16329" /* 16329 */;
import _mod16330 from "module_16330" /* 16330 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16329) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16283.state) {
    let tmp = _mod16330("state");
    let closure_6 = tmp;
    _mod16312[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16290")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16267).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16323(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16290")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16290")(arg0, closure_6);
    };
    fn6 = fn3;
  }
  let obj = {
    set: fn,
    get: fn2,
    has: fn3,
    enforce(toString) {
        let tmp2;
        if (fn6(toString)) {
          tmp2 = fn5(toString);
        } else {
          tmp2 = fn4(toString, {});
        }
        return tmp2;
      },
    getterFor(arg0) {
        let closure_0 = arg0;
        return (arg0) => {
          if (_mod16292(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16267.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16283.state;
if (!state) {
  const _module = _mod16283;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16267.WeakMap();
  let tmp4 = weakMap;
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  const obj = state;
  if (state.has(facade)) {
    const self = this;
    const self2 = this;
    const typeError = new _mod16267.TypeError("Object already initialized");
    throw typeError;
  } else {
    arg1.facade = facade;
    const result = obj.set(facade, arg1);
    return arg1;
  }
};
fn5 = function n(arg0) {
  const tmp = state.get(arg0) || {};
  return tmp;
};
fn6 = function u(arg0) {
  return state.has(arg0);
};
fn3 = fn6;
fn2 = fn5;
fn = fn4;
