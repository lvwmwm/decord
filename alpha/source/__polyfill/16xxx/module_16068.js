// Module ID: 16068
// Function ID: 16069
// Dependencies: [16069, 16017, 16013, 16014, 16033, 16070, 16071, 16036]

// Module 16068
import _mod16013 from "module_16013" /* 16013 */;
import _mod16014 from "module_16014" /* 16014 */;
import _mod16017 from "module_16017" /* 16017 */;
import _mod16033 from "module_16033" /* 16033 */;
import _mod16036 from "module_16036" /* 16036 */;
import _mod16070 from "module_16070" /* 16070 */;
import _mod16071 from "module_16071" /* 16071 */;
import prop from "module_16069" /* 16069 */;

let closure_5 = _mod16017("".slice);
let closure_6 = _mod16017("".replace);
let closure_7 = _mod16017([].join);
let tmp = _mod16013 && !_mod16014(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16033(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16070.CONFIGURABLE && toString.name !== text2;
    _mod16070.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16013) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16033)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16033(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16013) {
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
  const tmp8Result = _mod16071;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16033(enforceResult, "source")) {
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
  let source = _mod16036(this);
  if (source) {
    const tmpResult = _mod16071;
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
