// Module ID: 16212
// Function ID: 16213
// Dependencies: [16176, 16151, 16213, 16167, 16214, 16196, 16174, 16207]

// Module 16212
import _mod16151 from "module_16151" /* 16151 */;
import _mod16167 from "module_16167" /* 16167 */;
import _mod16176 from "module_16176" /* 16176 */;
import _mod16196 from "module_16196" /* 16196 */;
import _mod16207 from "module_16207" /* 16207 */;
import _mod16213 from "module_16213" /* 16213 */;
import _mod16214 from "module_16214" /* 16214 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16213) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16167.state) {
    let tmp = _mod16214("state");
    let closure_6 = tmp;
    _mod16196[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16174")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16151).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16207(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16174")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16174")(arg0, closure_6);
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
          if (_mod16176(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16151.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16167.state;
if (!state) {
  const _module = _mod16167;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16151.WeakMap();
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
    const typeError = new _mod16151.TypeError("Object already initialized");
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
