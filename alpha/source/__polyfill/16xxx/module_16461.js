// Module ID: 16461
// Function ID: 16462
// Dependencies: [16425, 16400, 16462, 16416, 16463, 16445, 16423, 16456]

// Module 16461
import _mod16400 from "module_16400" /* 16400 */;
import _mod16416 from "module_16416" /* 16416 */;
import _mod16425 from "module_16425" /* 16425 */;
import _mod16445 from "module_16445" /* 16445 */;
import _mod16456 from "module_16456" /* 16456 */;
import _mod16462 from "module_16462" /* 16462 */;
import _mod16463 from "module_16463" /* 16463 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16462) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16416.state) {
    let tmp = _mod16463("state");
    let closure_6 = tmp;
    _mod16445[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16423")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16400).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16456(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16423")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16423")(arg0, closure_6);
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
          if (_mod16425(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16400.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16416.state;
if (!state) {
  const _module = _mod16416;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16400.WeakMap();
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
    const typeError = new _mod16400.TypeError("Object already initialized");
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
