// Module ID: 15802
// Function ID: 15803
// Dependencies: [15766, 15741, 15803, 15757, 15804, 15786, 15764, 15797]

// Module 15802
import _mod15741 from "module_15741" /* 15741 */;
import _mod15757 from "module_15757" /* 15757 */;
import _mod15766 from "module_15766" /* 15766 */;
import _mod15786 from "module_15786" /* 15786 */;
import _mod15797 from "module_15797" /* 15797 */;
import _mod15803 from "module_15803" /* 15803 */;
import _mod15804 from "module_15804" /* 15804 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod15803) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod15757.state) {
    let tmp = _mod15804("state");
    let closure_6 = tmp;
    _mod15786[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_15764")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(15741).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod15797(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_15764")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_15764")(arg0, closure_6);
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
          if (_mod15766(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod15741.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod15757.state;
if (!state) {
  const _module = _mod15757;
  let self = this;
  let self2 = this;
  const weakMap = new _mod15741.WeakMap();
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
    const typeError = new _mod15741.TypeError("Object already initialized");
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
