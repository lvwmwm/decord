// Module ID: 16209
// Function ID: 16210
// Dependencies: [16210, 16158, 16154, 16155, 16174, 16211, 16212, 16177]

// Module 16209
import _mod16154 from "module_16154" /* 16154 */;
import _mod16155 from "module_16155" /* 16155 */;
import _mod16158 from "module_16158" /* 16158 */;
import _mod16174 from "module_16174" /* 16174 */;
import _mod16177 from "module_16177" /* 16177 */;
import _mod16211 from "module_16211" /* 16211 */;
import _mod16212 from "module_16212" /* 16212 */;
import prop from "module_16210" /* 16210 */;

let closure_5 = _mod16158("".slice);
let closure_6 = _mod16158("".replace);
let closure_7 = _mod16158([].join);
let tmp = _mod16154 && !_mod16155(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16174(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16211.CONFIGURABLE && toString.name !== text2;
    _mod16211.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16154) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16174)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16174(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16154) {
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
  const tmp8Result = _mod16212;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16174(enforceResult, "source")) {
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
  let source = _mod16177(this);
  if (source) {
    const tmpResult = _mod16212;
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
