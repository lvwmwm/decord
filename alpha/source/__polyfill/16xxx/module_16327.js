// Module ID: 16327
// Function ID: 16328
// Dependencies: [16291, 16266, 16328, 16282, 16329, 16311, 16289, 16322]

// Module 16327
import _mod16266 from "module_16266" /* 16266 */;
import _mod16282 from "module_16282" /* 16282 */;
import _mod16291 from "module_16291" /* 16291 */;
import _mod16311 from "module_16311" /* 16311 */;
import _mod16322 from "module_16322" /* 16322 */;
import _mod16328 from "module_16328" /* 16328 */;
import _mod16329 from "module_16329" /* 16329 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16328) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16282.state) {
    let tmp = _mod16329("state");
    let closure_6 = tmp;
    _mod16311[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16289")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16266).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16322(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16289")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16289")(arg0, closure_6);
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
          if (_mod16291(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16266.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16282.state;
if (!state) {
  const _module = _mod16282;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16266.WeakMap();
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
    const typeError = new _mod16266.TypeError("Object already initialized");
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
