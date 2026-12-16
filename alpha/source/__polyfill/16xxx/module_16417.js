// Module ID: 16417
// Function ID: 16418
// Dependencies: [16418, 16366, 16362, 16363, 16382, 16419, 16420, 16385]

// Module 16417
import _mod16362 from "module_16362" /* 16362 */;
import _mod16363 from "module_16363" /* 16363 */;
import _mod16366 from "module_16366" /* 16366 */;
import _mod16382 from "module_16382" /* 16382 */;
import _mod16385 from "module_16385" /* 16385 */;
import _mod16419 from "module_16419" /* 16419 */;
import _mod16420 from "module_16420" /* 16420 */;
import prop from "module_16418" /* 16418 */;

let closure_5 = _mod16366("".slice);
let closure_6 = _mod16366("".replace);
let closure_7 = _mod16366([].join);
let tmp = _mod16362 && !_mod16363(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16382(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16419.CONFIGURABLE && toString.name !== text2;
    _mod16419.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16362) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16382)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16382(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16362) {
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
  const tmp8Result = _mod16420;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16382(enforceResult, "source")) {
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
  let source = _mod16385(this);
  if (source) {
    const tmpResult = _mod16420;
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
