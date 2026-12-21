// Module ID: 16646
// Function ID: 16647
// Dependencies: [16647, 16595, 16591, 16592, 16611, 16648, 16649, 16614]

// Module 16646
import _mod16591 from "module_16591" /* 16591 */;
import _mod16592 from "module_16592" /* 16592 */;
import _mod16595 from "module_16595" /* 16595 */;
import _mod16611 from "module_16611" /* 16611 */;
import _mod16614 from "module_16614" /* 16614 */;
import _mod16648 from "module_16648" /* 16648 */;
import _mod16649 from "module_16649" /* 16649 */;
import prop from "module_16647" /* 16647 */;

let closure_5 = _mod16595("".slice);
let closure_6 = _mod16595("".replace);
let closure_7 = _mod16595([].join);
let tmp = _mod16591 && !_mod16592(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16611(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16648.CONFIGURABLE && toString.name !== text2;
    _mod16648.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16591) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16611)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16611(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16591) {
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
  const tmp8Result = _mod16649;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16611(enforceResult, "source")) {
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
  let source = _mod16614(this);
  if (source) {
    const tmpResult = _mod16649;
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
