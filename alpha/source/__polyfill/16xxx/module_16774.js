// Module ID: 16774
// Function ID: 16775
// Dependencies: [16738, 16713, 16775, 16729, 16776, 16758, 16736, 16769]

// Module 16774
import _mod16713 from "module_16713" /* 16713 */;
import _mod16729 from "module_16729" /* 16729 */;
import _mod16738 from "module_16738" /* 16738 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16769 from "module_16769" /* 16769 */;
import _mod16775 from "module_16775" /* 16775 */;
import _mod16776 from "module_16776" /* 16776 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16775) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16729.state) {
    let tmp = _mod16776("state");
    let closure_6 = tmp;
    _mod16758[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16736")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16713).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16769(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16736")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16736")(arg0, closure_6);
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
          if (_mod16738(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16713.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16729.state;
if (!state) {
  const _module = _mod16729;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16713.WeakMap();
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
    const typeError = new _mod16713.TypeError("Object already initialized");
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
