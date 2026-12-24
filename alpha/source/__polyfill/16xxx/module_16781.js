// Module ID: 16781
// Function ID: 16782
// Dependencies: [16782, 16730, 16726, 16727, 16746, 16783, 16784, 16749]

// Module 16781
import _mod16726 from "module_16726" /* 16726 */;
import _mod16727 from "module_16727" /* 16727 */;
import _mod16730 from "module_16730" /* 16730 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16749 from "module_16749" /* 16749 */;
import _mod16783 from "module_16783" /* 16783 */;
import _mod16784 from "module_16784" /* 16784 */;
import prop from "module_16782" /* 16782 */;

let closure_5 = _mod16730("".slice);
let closure_6 = _mod16730("".replace);
let closure_7 = _mod16730([].join);
let tmp = _mod16726 && !_mod16727(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16746(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16783.CONFIGURABLE && toString.name !== text2;
    _mod16783.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16726) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16746)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16746(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16726) {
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
  const tmp8Result = _mod16784;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16746(enforceResult, "source")) {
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
  let source = _mod16749(this);
  if (source) {
    const tmpResult = _mod16784;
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
