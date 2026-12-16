// Module ID: 16419
// Function ID: 16420
// Dependencies: [16420, 16368, 16364, 16365, 16384, 16421, 16422, 16387]

// Module 16419
import _mod16364 from "module_16364" /* 16364 */;
import _mod16365 from "module_16365" /* 16365 */;
import _mod16368 from "module_16368" /* 16368 */;
import _mod16384 from "module_16384" /* 16384 */;
import _mod16387 from "module_16387" /* 16387 */;
import _mod16421 from "module_16421" /* 16421 */;
import _mod16422 from "module_16422" /* 16422 */;
import prop from "module_16420" /* 16420 */;

let closure_5 = _mod16368("".slice);
let closure_6 = _mod16368("".replace);
let closure_7 = _mod16368([].join);
let tmp = _mod16364 && !_mod16365(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16384(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16421.CONFIGURABLE && toString.name !== text2;
    _mod16421.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16364) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16384)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16384(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16364) {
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
  const tmp8Result = _mod16422;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16384(enforceResult, "source")) {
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
  let source = _mod16387(this);
  if (source) {
    const tmpResult = _mod16422;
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
