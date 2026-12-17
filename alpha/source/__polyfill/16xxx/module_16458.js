// Module ID: 16458
// Function ID: 16459
// Dependencies: [16459, 16407, 16403, 16404, 16423, 16460, 16461, 16426]

// Module 16458
import _mod16403 from "module_16403" /* 16403 */;
import _mod16404 from "module_16404" /* 16404 */;
import _mod16407 from "module_16407" /* 16407 */;
import _mod16423 from "module_16423" /* 16423 */;
import _mod16426 from "module_16426" /* 16426 */;
import _mod16460 from "module_16460" /* 16460 */;
import _mod16461 from "module_16461" /* 16461 */;
import prop from "module_16459" /* 16459 */;

let closure_5 = _mod16407("".slice);
let closure_6 = _mod16407("".replace);
let closure_7 = _mod16407([].join);
let tmp = _mod16403 && !_mod16404(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16423(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16460.CONFIGURABLE && toString.name !== text2;
    _mod16460.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16403) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16423)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16423(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16403) {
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
  const tmp8Result = _mod16461;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16423(enforceResult, "source")) {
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
  let source = _mod16426(this);
  if (source) {
    const tmpResult = _mod16461;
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
