// Module ID: 16328
// Function ID: 16329
// Dependencies: [16329, 16277, 16273, 16274, 16293, 16330, 16331, 16296]

// Module 16328
import _mod16273 from "module_16273" /* 16273 */;
import _mod16274 from "module_16274" /* 16274 */;
import _mod16277 from "module_16277" /* 16277 */;
import _mod16293 from "module_16293" /* 16293 */;
import _mod16296 from "module_16296" /* 16296 */;
import _mod16330 from "module_16330" /* 16330 */;
import _mod16331 from "module_16331" /* 16331 */;
import prop from "module_16329" /* 16329 */;

let closure_5 = _mod16277("".slice);
let closure_6 = _mod16277("".replace);
let closure_7 = _mod16277([].join);
let tmp = _mod16273 && !_mod16274(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16293(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16330.CONFIGURABLE && toString.name !== text2;
    _mod16330.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16273) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16293)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16293(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16273) {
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
  const tmp8Result = _mod16331;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16293(enforceResult, "source")) {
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
  let source = _mod16296(this);
  if (source) {
    const tmpResult = _mod16331;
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
