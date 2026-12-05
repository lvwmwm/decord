// Module ID: 16143
// Function ID: 16144
// Dependencies: [16107, 16082, 16144, 16098, 16145, 16127, 16105, 16138]

// Module 16143
import _mod16082 from "module_16082" /* 16082 */;
import _mod16098 from "module_16098" /* 16098 */;
import _mod16107 from "module_16107" /* 16107 */;
import _mod16127 from "module_16127" /* 16127 */;
import _mod16138 from "module_16138" /* 16138 */;
import _mod16144 from "module_16144" /* 16144 */;
import _mod16145 from "module_16145" /* 16145 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16144) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16098.state) {
    let tmp = _mod16145("state");
    let closure_6 = tmp;
    _mod16127[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16105")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16082).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16138(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16105")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16105")(arg0, closure_6);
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
          if (_mod16107(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16082.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16098.state;
if (!state) {
  const _module = _mod16098;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16082.WeakMap();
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
    const typeError = new _mod16082.TypeError("Object already initialized");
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
