// Module ID: 16784
// Function ID: 16785
// Dependencies: [16748, 16723, 16785, 16739, 16786, 16768, 16746, 16779]

// Module 16784
import _mod16723 from "module_16723" /* 16723 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16748 from "module_16748" /* 16748 */;
import _mod16768 from "module_16768" /* 16768 */;
import _mod16779 from "module_16779" /* 16779 */;
import _mod16785 from "module_16785" /* 16785 */;
import _mod16786 from "module_16786" /* 16786 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16785) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16739.state) {
    let tmp = _mod16786("state");
    let closure_6 = tmp;
    _mod16768[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16746")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16723).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16779(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16746")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16746")(arg0, closure_6);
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
          if (_mod16748(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16723.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16739.state;
if (!state) {
  const _module = _mod16739;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16723.WeakMap();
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
    const typeError = new _mod16723.TypeError("Object already initialized");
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
