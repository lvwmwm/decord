// Module ID: 16641
// Function ID: 16642
// Dependencies: [16642, 16590, 16586, 16587, 16606, 16643, 16644, 16609]

// Module 16641
import _mod16586 from "module_16586" /* 16586 */;
import _mod16587 from "module_16587" /* 16587 */;
import _mod16590 from "module_16590" /* 16590 */;
import _mod16606 from "module_16606" /* 16606 */;
import _mod16609 from "module_16609" /* 16609 */;
import _mod16643 from "module_16643" /* 16643 */;
import _mod16644 from "module_16644" /* 16644 */;
import prop from "module_16642" /* 16642 */;

let closure_5 = _mod16590("".slice);
let closure_6 = _mod16590("".replace);
let closure_7 = _mod16590([].join);
let tmp = _mod16586 && !_mod16587(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16606(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16643.CONFIGURABLE && toString.name !== text2;
    _mod16643.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16586) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16606)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16606(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16586) {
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
  const tmp8Result = _mod16644;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16606(enforceResult, "source")) {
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
  let source = _mod16609(this);
  if (source) {
    const tmpResult = _mod16644;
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
