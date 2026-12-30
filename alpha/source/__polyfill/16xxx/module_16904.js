// Module ID: 16904
// Function ID: 16905
// Dependencies: [16905, 16853, 16849, 16850, 16869, 16906, 16907, 16872]

// Module 16904
import _mod16849 from "module_16849" /* 16849 */;
import _mod16850 from "module_16850" /* 16850 */;
import _mod16853 from "module_16853" /* 16853 */;
import _mod16869 from "module_16869" /* 16869 */;
import _mod16872 from "module_16872" /* 16872 */;
import _mod16906 from "module_16906" /* 16906 */;
import _mod16907 from "module_16907" /* 16907 */;
import prop from "module_16905" /* 16905 */;

let closure_5 = _mod16853("".slice);
let closure_6 = _mod16853("".replace);
let closure_7 = _mod16853([].join);
let tmp = _mod16849 && !_mod16850(() => 8 !== defineProperty(() => {

}, "length", { value: 8 }).length);
let closure_8 = tmp;
const str = String(String);
let closure_9 = str.split("String");
const fn = (toString, toString2, arg2) => {
  let text = toString2;
  const tmp = String;
  if ("Symbol(" === closure_5(String(toString2), 0, 7)) {
    text = `${"[" + closure_6(tmp(toString2), /^Symbol\(([^)]*)\).*$/, "$1")}]`;
  }
  let text1 = text;
  const tmp4 = arg2 && arg2.getter;
  if (tmp4) {
    text1 = `get ${tmp2}`;
  }
  let text2 = text1;
  const tmp6 = arg2 && arg2.setter;
  if (tmp6) {
    text2 = `set ${tmp5}`;
  }
  const tmp10 = _mod16869(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16906.CONFIGURABLE && toString.name !== text2;
    _mod16906.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16849) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16869)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16869(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16849) {
            defineProperty(toString, "prototype", { writable: false });
          }
        }
      }
    }
    if (toString.prototype) {
      toString.prototype = undefined;
    }
  } catch (err) {
  }
  const tmp8Result = _mod16907;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16869(enforceResult, "source")) {
    let str10 = "";
    const tmp21 = closure_7;
    const tmp22 = closure_9;
    if (typeof text2 === "string") {
      str10 = text2;
    }
    enforceResult.source = tmp21(tmp22, str10);
  }
  return toString;
};
function toString() {
  const self = this;
  let source = _mod16872(this);
  if (source) {
    const tmpResult = _mod16907;
    source = tmpResult.get(self).source;
  }
  if (!source) {
    source = prop(self);
  }
  return source;
}
fn(toString, "toString");
prototype.toString = toString;

export default fn;
