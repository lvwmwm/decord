// Module ID: 16199
// Function ID: 16200
// Dependencies: [16163, 16138, 16200, 16154, 16201, 16183, 16161, 16194]

// Module 16199
import _mod16138 from "module_16138" /* 16138 */;
import _mod16154 from "module_16154" /* 16154 */;
import _mod16163 from "module_16163" /* 16163 */;
import _mod16183 from "module_16183" /* 16183 */;
import _mod16194 from "module_16194" /* 16194 */;
import _mod16200 from "module_16200" /* 16200 */;
import _mod16201 from "module_16201" /* 16201 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16200) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16154.state) {
    let tmp = _mod16201("state");
    let closure_6 = tmp;
    _mod16183[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16161")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16138).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16194(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16161")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16161")(arg0, closure_6);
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
          if (_mod16163(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16138.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16154.state;
if (!state) {
  const _module = _mod16154;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16138.WeakMap();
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
    const typeError = new _mod16138.TypeError("Object already initialized");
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
