// Module ID: 16331
// Function ID: 16332
// Dependencies: [16295, 16270, 16332, 16286, 16333, 16315, 16293, 16326]

// Module 16331
import _mod16270 from "module_16270" /* 16270 */;
import _mod16286 from "module_16286" /* 16286 */;
import _mod16295 from "module_16295" /* 16295 */;
import _mod16315 from "module_16315" /* 16315 */;
import _mod16326 from "module_16326" /* 16326 */;
import _mod16332 from "module_16332" /* 16332 */;
import _mod16333 from "module_16333" /* 16333 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16332) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16286.state) {
    let tmp = _mod16333("state");
    let closure_6 = tmp;
    _mod16315[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16293")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16270).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16326(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16293")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16293")(arg0, closure_6);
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
          if (_mod16295(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16270.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16286.state;
if (!state) {
  const _module = _mod16286;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16270.WeakMap();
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
    const typeError = new _mod16270.TypeError("Object already initialized");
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
