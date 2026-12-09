// Module ID: 16239
// Function ID: 16240
// Dependencies: [16203, 16178, 16240, 16194, 16241, 16223, 16201, 16234]

// Module 16239
import _mod16178 from "module_16178" /* 16178 */;
import _mod16194 from "module_16194" /* 16194 */;
import _mod16203 from "module_16203" /* 16203 */;
import _mod16223 from "module_16223" /* 16223 */;
import _mod16234 from "module_16234" /* 16234 */;
import _mod16240 from "module_16240" /* 16240 */;
import _mod16241 from "module_16241" /* 16241 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16240) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16194.state) {
    let tmp = _mod16241("state");
    let closure_6 = tmp;
    _mod16223[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16201")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16178).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16234(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16201")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16201")(arg0, closure_6);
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
          if (_mod16203(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16178.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16194.state;
if (!state) {
  const _module = _mod16194;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16178.WeakMap();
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
    const typeError = new _mod16178.TypeError("Object already initialized");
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
