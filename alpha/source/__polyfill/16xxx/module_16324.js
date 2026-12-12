// Module ID: 16324
// Function ID: 16325
// Dependencies: [16325, 16273, 16269, 16270, 16289, 16326, 16327, 16292]

// Module 16324
import _mod16269 from "module_16269" /* 16269 */;
import _mod16270 from "module_16270" /* 16270 */;
import _mod16273 from "module_16273" /* 16273 */;
import _mod16289 from "module_16289" /* 16289 */;
import _mod16292 from "module_16292" /* 16292 */;
import _mod16326 from "module_16326" /* 16326 */;
import _mod16327 from "module_16327" /* 16327 */;
import prop from "module_16325" /* 16325 */;

let closure_5 = _mod16273("".slice);
let closure_6 = _mod16273("".replace);
let closure_7 = _mod16273([].join);
let tmp = _mod16269 && !_mod16270(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16289(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16326.CONFIGURABLE && toString.name !== text2;
    _mod16326.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16269) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16289)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16289(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16269) {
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
  const tmp8Result = _mod16327;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16289(enforceResult, "source")) {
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
  let source = _mod16292(this);
  if (source) {
    const tmpResult = _mod16327;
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
