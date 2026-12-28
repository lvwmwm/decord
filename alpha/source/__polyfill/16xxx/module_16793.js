// Module ID: 16793
// Function ID: 16794
// Dependencies: [16757, 16732, 16794, 16748, 16795, 16777, 16755, 16788]

// Module 16793
import _mod16732 from "module_16732" /* 16732 */;
import _mod16748 from "module_16748" /* 16748 */;
import _mod16757 from "module_16757" /* 16757 */;
import _mod16777 from "module_16777" /* 16777 */;
import _mod16788 from "module_16788" /* 16788 */;
import _mod16794 from "module_16794" /* 16794 */;
import _mod16795 from "module_16795" /* 16795 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16794) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16748.state) {
    let tmp = _mod16795("state");
    let closure_6 = tmp;
    _mod16777[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16755")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16732).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16788(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16755")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16755")(arg0, closure_6);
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
          if (_mod16757(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16732.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16748.state;
if (!state) {
  const _module = _mod16748;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16732.WeakMap();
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
    const typeError = new _mod16732.TypeError("Object already initialized");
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
