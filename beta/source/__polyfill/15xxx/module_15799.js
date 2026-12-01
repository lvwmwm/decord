// Module ID: 15799
// Function ID: 15800
// Dependencies: [15800, 15748, 15744, 15745, 15764, 15801, 15802, 15767]

// Module 15799
import _mod15744 from "module_15744" /* 15744 */;
import _mod15745 from "module_15745" /* 15745 */;
import _mod15748 from "module_15748" /* 15748 */;
import _mod15764 from "module_15764" /* 15764 */;
import _mod15767 from "module_15767" /* 15767 */;
import _mod15801 from "module_15801" /* 15801 */;
import _mod15802 from "module_15802" /* 15802 */;
import prop from "module_15800" /* 15800 */;

let closure_5 = _mod15748("".slice);
let closure_6 = _mod15748("".replace);
let closure_7 = _mod15748([].join);
let tmp = _mod15744 && !_mod15745(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod15764(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod15801.CONFIGURABLE && toString.name !== text2;
    _mod15801.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod15744) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(15764)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod15764(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod15744) {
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
  const tmp8Result = _mod15802;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod15764(enforceResult, "source")) {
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
  let source = _mod15767(this);
  if (source) {
    const tmpResult = _mod15802;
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
