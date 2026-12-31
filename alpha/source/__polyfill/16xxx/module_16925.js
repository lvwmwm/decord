// Module ID: 16925
// Function ID: 16926
// Dependencies: [16926, 16874, 16870, 16871, 16890, 16927, 16928, 16893]

// Module 16925
import _mod16870 from "module_16870" /* 16870 */;
import _mod16871 from "module_16871" /* 16871 */;
import _mod16874 from "module_16874" /* 16874 */;
import _mod16890 from "module_16890" /* 16890 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16927 from "module_16927" /* 16927 */;
import _mod16928 from "module_16928" /* 16928 */;
import prop from "module_16926" /* 16926 */;

let closure_5 = _mod16874("".slice);
let closure_6 = _mod16874("".replace);
let closure_7 = _mod16874([].join);
let tmp = _mod16870 && !_mod16871(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16890(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16927.CONFIGURABLE && toString.name !== text2;
    _mod16927.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16870) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16890)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16890(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16870) {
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
  const tmp8Result = _mod16928;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16890(enforceResult, "source")) {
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
  let source = _mod16893(this);
  if (source) {
    const tmpResult = _mod16928;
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
