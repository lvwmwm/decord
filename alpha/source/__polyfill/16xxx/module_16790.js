// Module ID: 16790
// Function ID: 16791
// Dependencies: [16791, 16739, 16735, 16736, 16755, 16792, 16793, 16758]

// Module 16790
import _mod16735 from "module_16735" /* 16735 */;
import _mod16736 from "module_16736" /* 16736 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16755 from "module_16755" /* 16755 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16792 from "module_16792" /* 16792 */;
import _mod16793 from "module_16793" /* 16793 */;
import prop from "module_16791" /* 16791 */;

let closure_5 = _mod16739("".slice);
let closure_6 = _mod16739("".replace);
let closure_7 = _mod16739([].join);
let tmp = _mod16735 && !_mod16736(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16755(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16792.CONFIGURABLE && toString.name !== text2;
    _mod16792.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16735) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16755)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16755(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16735) {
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
  const tmp8Result = _mod16793;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16755(enforceResult, "source")) {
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
  let source = _mod16758(this);
  if (source) {
    const tmpResult = _mod16793;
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
