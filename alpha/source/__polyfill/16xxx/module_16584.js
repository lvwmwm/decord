// Module ID: 16584
// Function ID: 16585
// Dependencies: [16548, 16523, 16585, 16539, 16586, 16568, 16546, 16579]

// Module 16584
import _mod16523 from "module_16523" /* 16523 */;
import _mod16539 from "module_16539" /* 16539 */;
import _mod16548 from "module_16548" /* 16548 */;
import _mod16568 from "module_16568" /* 16568 */;
import _mod16579 from "module_16579" /* 16579 */;
import _mod16585 from "module_16585" /* 16585 */;
import _mod16586 from "module_16586" /* 16586 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16585) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16539.state) {
    let tmp = _mod16586("state");
    let closure_6 = tmp;
    _mod16568[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16546")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16523).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16579(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16546")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16546")(arg0, closure_6);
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
          if (_mod16548(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16523.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16539.state;
if (!state) {
  const _module = _mod16539;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16523.WeakMap();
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
    const typeError = new _mod16523.TypeError("Object already initialized");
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
