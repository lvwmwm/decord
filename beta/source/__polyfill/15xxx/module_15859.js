// Module ID: 15859
// Function ID: 15860
// Dependencies: [15823, 15798, 15860, 15814, 15861, 15843, 15821, 15854]

// Module 15859
import _mod15798 from "module_15798" /* 15798 */;
import _mod15814 from "module_15814" /* 15814 */;
import _mod15823 from "module_15823" /* 15823 */;
import _mod15843 from "module_15843" /* 15843 */;
import _mod15854 from "module_15854" /* 15854 */;
import _mod15860 from "module_15860" /* 15860 */;
import _mod15861 from "module_15861" /* 15861 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod15860) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod15814.state) {
    let tmp = _mod15861("state");
    let closure_6 = tmp;
    _mod15843[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_15821")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(15798).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod15854(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_15821")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_15821")(arg0, closure_6);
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
          if (_mod15823(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod15798.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod15814.state;
if (!state) {
  const _module = _mod15814;
  let self = this;
  let self2 = this;
  const weakMap = new _mod15798.WeakMap();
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
    const typeError = new _mod15798.TypeError("Object already initialized");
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
