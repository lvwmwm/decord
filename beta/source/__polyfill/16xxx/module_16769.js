// Module ID: 16769
// Function ID: 16770
// Dependencies: [16770, 16718, 16714, 16715, 16734, 16771, 16772, 16737]

// Module 16769
import _mod16714 from "module_16714" /* 16714 */;
import _mod16715 from "module_16715" /* 16715 */;
import _mod16718 from "module_16718" /* 16718 */;
import _mod16734 from "module_16734" /* 16734 */;
import _mod16737 from "module_16737" /* 16737 */;
import _mod16771 from "module_16771" /* 16771 */;
import _mod16772 from "module_16772" /* 16772 */;
import prop from "module_16770" /* 16770 */;

let closure_5 = _mod16718("".slice);
let closure_6 = _mod16718("".replace);
let closure_7 = _mod16718([].join);
let tmp = _mod16714 && !_mod16715(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16734(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16771.CONFIGURABLE && toString.name !== text2;
    _mod16771.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16714) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16734)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16734(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16714) {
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
  const tmp8Result = _mod16772;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16734(enforceResult, "source")) {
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
  let source = _mod16737(this);
  if (source) {
    const tmpResult = _mod16772;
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
