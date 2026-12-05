// Module ID: 16069
// Function ID: 16070
// Dependencies: [16070, 16018, 16014, 16015, 16034, 16071, 16072, 16037]

// Module 16069
import _mod16014 from "module_16014" /* 16014 */;
import _mod16015 from "module_16015" /* 16015 */;
import _mod16018 from "module_16018" /* 16018 */;
import _mod16034 from "module_16034" /* 16034 */;
import _mod16037 from "module_16037" /* 16037 */;
import _mod16071 from "module_16071" /* 16071 */;
import _mod16072 from "module_16072" /* 16072 */;
import prop from "module_16070" /* 16070 */;

let closure_5 = _mod16018("".slice);
let closure_6 = _mod16018("".replace);
let closure_7 = _mod16018([].join);
let tmp = _mod16014 && !_mod16015(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16034(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16071.CONFIGURABLE && toString.name !== text2;
    _mod16071.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16014) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16034)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16034(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16014) {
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
  const tmp8Result = _mod16072;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16034(enforceResult, "source")) {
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
  let source = _mod16037(this);
  if (source) {
    const tmpResult = _mod16072;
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
