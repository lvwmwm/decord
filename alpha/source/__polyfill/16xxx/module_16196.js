// Module ID: 16196
// Function ID: 16197
// Dependencies: [16197, 16145, 16141, 16142, 16161, 16198, 16199, 16164]

// Module 16196
import _mod16141 from "module_16141" /* 16141 */;
import _mod16142 from "module_16142" /* 16142 */;
import _mod16145 from "module_16145" /* 16145 */;
import _mod16161 from "module_16161" /* 16161 */;
import _mod16164 from "module_16164" /* 16164 */;
import _mod16198 from "module_16198" /* 16198 */;
import _mod16199 from "module_16199" /* 16199 */;
import prop from "module_16197" /* 16197 */;

let closure_5 = _mod16145("".slice);
let closure_6 = _mod16145("".replace);
let closure_7 = _mod16145([].join);
let tmp = _mod16141 && !_mod16142(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16161(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16198.CONFIGURABLE && toString.name !== text2;
    _mod16198.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16141) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16161)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16161(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16141) {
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
  const tmp8Result = _mod16199;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16161(enforceResult, "source")) {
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
  let source = _mod16164(this);
  if (source) {
    const tmpResult = _mod16199;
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
