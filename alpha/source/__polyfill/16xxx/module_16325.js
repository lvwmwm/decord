// Module ID: 16325
// Function ID: 16326
// Dependencies: [16326, 16274, 16270, 16271, 16290, 16327, 16328, 16293]

// Module 16325
import _mod16270 from "module_16270" /* 16270 */;
import _mod16271 from "module_16271" /* 16271 */;
import _mod16274 from "module_16274" /* 16274 */;
import _mod16290 from "module_16290" /* 16290 */;
import _mod16293 from "module_16293" /* 16293 */;
import _mod16327 from "module_16327" /* 16327 */;
import _mod16328 from "module_16328" /* 16328 */;
import prop from "module_16326" /* 16326 */;

let closure_5 = _mod16274("".slice);
let closure_6 = _mod16274("".replace);
let closure_7 = _mod16274([].join);
let tmp = _mod16270 && !_mod16271(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16290(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16327.CONFIGURABLE && toString.name !== text2;
    _mod16327.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16270) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16290)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16290(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16270) {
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
  const tmp8Result = _mod16328;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16290(enforceResult, "source")) {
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
  let source = _mod16293(this);
  if (source) {
    const tmpResult = _mod16328;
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
