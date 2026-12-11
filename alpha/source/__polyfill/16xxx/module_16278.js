// Module ID: 16278
// Function ID: 16279
// Dependencies: [16279, 16227, 16223, 16224, 16243, 16280, 16281, 16246]

// Module 16278
import _mod16223 from "module_16223" /* 16223 */;
import _mod16224 from "module_16224" /* 16224 */;
import _mod16227 from "module_16227" /* 16227 */;
import _mod16243 from "module_16243" /* 16243 */;
import _mod16246 from "module_16246" /* 16246 */;
import _mod16280 from "module_16280" /* 16280 */;
import _mod16281 from "module_16281" /* 16281 */;
import prop from "module_16279" /* 16279 */;

let closure_5 = _mod16227("".slice);
let closure_6 = _mod16227("".replace);
let closure_7 = _mod16227([].join);
let tmp = _mod16223 && !_mod16224(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16243(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16280.CONFIGURABLE && toString.name !== text2;
    _mod16280.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16223) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16243)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16243(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16223) {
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
  const tmp8Result = _mod16281;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16243(enforceResult, "source")) {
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
  let source = _mod16246(this);
  if (source) {
    const tmpResult = _mod16281;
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
