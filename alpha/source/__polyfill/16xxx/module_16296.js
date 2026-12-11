// Module ID: 16296
// Function ID: 16297
// Dependencies: [16297, 16245, 16241, 16242, 16261, 16298, 16299, 16264]

// Module 16296
import _mod16241 from "module_16241" /* 16241 */;
import _mod16242 from "module_16242" /* 16242 */;
import _mod16245 from "module_16245" /* 16245 */;
import _mod16261 from "module_16261" /* 16261 */;
import _mod16264 from "module_16264" /* 16264 */;
import _mod16298 from "module_16298" /* 16298 */;
import _mod16299 from "module_16299" /* 16299 */;
import prop from "module_16297" /* 16297 */;

let closure_5 = _mod16245("".slice);
let closure_6 = _mod16245("".replace);
let closure_7 = _mod16245([].join);
let tmp = _mod16241 && !_mod16242(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16261(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16298.CONFIGURABLE && toString.name !== text2;
    _mod16298.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16241) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16261)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16261(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16241) {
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
  const tmp8Result = _mod16299;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16261(enforceResult, "source")) {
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
  let source = _mod16264(this);
  if (source) {
    const tmpResult = _mod16299;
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
