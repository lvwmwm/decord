// Module ID: 16771
// Function ID: 16772
// Dependencies: [16772, 16720, 16716, 16717, 16736, 16773, 16774, 16739]

// Module 16771
import _mod16716 from "module_16716" /* 16716 */;
import _mod16717 from "module_16717" /* 16717 */;
import _mod16720 from "module_16720" /* 16720 */;
import _mod16736 from "module_16736" /* 16736 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16773 from "module_16773" /* 16773 */;
import _mod16774 from "module_16774" /* 16774 */;
import prop from "module_16772" /* 16772 */;

let closure_5 = _mod16720("".slice);
let closure_6 = _mod16720("".replace);
let closure_7 = _mod16720([].join);
let tmp = _mod16716 && !_mod16717(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16736(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16773.CONFIGURABLE && toString.name !== text2;
    _mod16773.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16716) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16736)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16736(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16716) {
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
  const tmp8Result = _mod16774;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16736(enforceResult, "source")) {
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
  let source = _mod16739(this);
  if (source) {
    const tmpResult = _mod16774;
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
