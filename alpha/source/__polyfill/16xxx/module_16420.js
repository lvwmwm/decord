// Module ID: 16420
// Function ID: 16421
// Dependencies: [16384, 16359, 16421, 16375, 16422, 16404, 16382, 16415]

// Module 16420
import _mod16359 from "module_16359" /* 16359 */;
import _mod16375 from "module_16375" /* 16375 */;
import _mod16384 from "module_16384" /* 16384 */;
import _mod16404 from "module_16404" /* 16404 */;
import _mod16415 from "module_16415" /* 16415 */;
import _mod16421 from "module_16421" /* 16421 */;
import _mod16422 from "module_16422" /* 16422 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16421) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16375.state) {
    let tmp = _mod16422("state");
    let closure_6 = tmp;
    _mod16404[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16382")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16359).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16415(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16382")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16382")(arg0, closure_6);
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
          if (_mod16384(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16359.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16375.state;
if (!state) {
  const _module = _mod16375;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16359.WeakMap();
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
    const typeError = new _mod16359.TypeError("Object already initialized");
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
