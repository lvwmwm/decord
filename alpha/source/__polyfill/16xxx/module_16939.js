// Module ID: 16939
// Function ID: 16940
// Dependencies: [16940, 16888, 16884, 16885, 16904, 16941, 16942, 16907]

// Module 16939
import _mod16884 from "module_16884" /* 16884 */;
import _mod16885 from "module_16885" /* 16885 */;
import _mod16888 from "module_16888" /* 16888 */;
import _mod16904 from "module_16904" /* 16904 */;
import _mod16907 from "module_16907" /* 16907 */;
import _mod16941 from "module_16941" /* 16941 */;
import _mod16942 from "module_16942" /* 16942 */;
import prop from "module_16940" /* 16940 */;

let closure_5 = _mod16888("".slice);
let closure_6 = _mod16888("".replace);
let closure_7 = _mod16888([].join);
let tmp = _mod16884 && !_mod16885(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16904(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16941.CONFIGURABLE && toString.name !== text2;
    _mod16941.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16884) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16904)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16904(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16884) {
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
  const tmp8Result = _mod16942;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16904(enforceResult, "source")) {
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
  let source = _mod16907(this);
  if (source) {
    const tmpResult = _mod16942;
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
