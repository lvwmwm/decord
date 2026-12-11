// Module ID: 16281
// Function ID: 16282
// Dependencies: [16245, 16220, 16282, 16236, 16283, 16265, 16243, 16276]

// Module 16281
import _mod16220 from "module_16220" /* 16220 */;
import _mod16236 from "module_16236" /* 16236 */;
import _mod16245 from "module_16245" /* 16245 */;
import _mod16265 from "module_16265" /* 16265 */;
import _mod16276 from "module_16276" /* 16276 */;
import _mod16282 from "module_16282" /* 16282 */;
import _mod16283 from "module_16283" /* 16283 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16282) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16236.state) {
    let tmp = _mod16283("state");
    let closure_6 = tmp;
    _mod16265[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16243")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16220).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16276(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16243")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16243")(arg0, closure_6);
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
          if (_mod16245(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16220.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16236.state;
if (!state) {
  const _module = _mod16236;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16220.WeakMap();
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
    const typeError = new _mod16220.TypeError("Object already initialized");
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
