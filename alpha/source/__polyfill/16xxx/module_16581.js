// Module ID: 16581
// Function ID: 16582
// Dependencies: [16582, 16530, 16526, 16527, 16546, 16583, 16584, 16549]

// Module 16581
import _mod16526 from "module_16526" /* 16526 */;
import _mod16527 from "module_16527" /* 16527 */;
import _mod16530 from "module_16530" /* 16530 */;
import _mod16546 from "module_16546" /* 16546 */;
import _mod16549 from "module_16549" /* 16549 */;
import _mod16583 from "module_16583" /* 16583 */;
import _mod16584 from "module_16584" /* 16584 */;
import prop from "module_16582" /* 16582 */;

let closure_5 = _mod16530("".slice);
let closure_6 = _mod16530("".replace);
let closure_7 = _mod16530([].join);
let tmp = _mod16526 && !_mod16527(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16546(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16583.CONFIGURABLE && toString.name !== text2;
    _mod16583.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16526) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16546)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16546(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16526) {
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
  const tmp8Result = _mod16584;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16546(enforceResult, "source")) {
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
  let source = _mod16549(this);
  if (source) {
    const tmpResult = _mod16584;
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
