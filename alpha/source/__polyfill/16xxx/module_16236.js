// Module ID: 16236
// Function ID: 16237
// Dependencies: [16237, 16185, 16181, 16182, 16201, 16238, 16239, 16204]

// Module 16236
import _mod16181 from "module_16181" /* 16181 */;
import _mod16182 from "module_16182" /* 16182 */;
import _mod16185 from "module_16185" /* 16185 */;
import _mod16201 from "module_16201" /* 16201 */;
import _mod16204 from "module_16204" /* 16204 */;
import _mod16238 from "module_16238" /* 16238 */;
import _mod16239 from "module_16239" /* 16239 */;
import prop from "module_16237" /* 16237 */;

let closure_5 = _mod16185("".slice);
let closure_6 = _mod16185("".replace);
let closure_7 = _mod16185([].join);
let tmp = _mod16181 && !_mod16182(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16201(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16238.CONFIGURABLE && toString.name !== text2;
    _mod16238.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16181) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16201)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16201(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16181) {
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
  const tmp8Result = _mod16239;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16201(enforceResult, "source")) {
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
  let source = _mod16204(this);
  if (source) {
    const tmpResult = _mod16239;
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
