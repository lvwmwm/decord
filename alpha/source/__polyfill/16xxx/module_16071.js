// Module ID: 16071
// Function ID: 16072
// Dependencies: [16035, 16010, 16072, 16026, 16073, 16055, 16033, 16066]

// Module 16071
import _mod16010 from "module_16010" /* 16010 */;
import _mod16026 from "module_16026" /* 16026 */;
import _mod16035 from "module_16035" /* 16035 */;
import _mod16055 from "module_16055" /* 16055 */;
import _mod16066 from "module_16066" /* 16066 */;
import _mod16072 from "module_16072" /* 16072 */;
import _mod16073 from "module_16073" /* 16073 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16072) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16026.state) {
    let tmp = _mod16073("state");
    let closure_6 = tmp;
    _mod16055[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16033")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16010).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16066(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16033")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16033")(arg0, closure_6);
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
          if (_mod16035(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16010.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16026.state;
if (!state) {
  const _module = _mod16026;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16010.WeakMap();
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
    const typeError = new _mod16010.TypeError("Object already initialized");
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
