// Module ID: 15798
// Function ID: 15799
// Dependencies: [15799, 15747, 15743, 15744, 15763, 15800, 15801, 15766]

// Module 15798
import _mod15743 from "module_15743" /* 15743 */;
import _mod15744 from "module_15744" /* 15744 */;
import _mod15747 from "module_15747" /* 15747 */;
import _mod15763 from "module_15763" /* 15763 */;
import _mod15766 from "module_15766" /* 15766 */;
import _mod15800 from "module_15800" /* 15800 */;
import _mod15801 from "module_15801" /* 15801 */;
import prop from "module_15799" /* 15799 */;

let closure_5 = _mod15747("".slice);
let closure_6 = _mod15747("".replace);
let closure_7 = _mod15747([].join);
let tmp = _mod15743 && !_mod15744(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod15763(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod15800.CONFIGURABLE && toString.name !== text2;
    _mod15800.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod15743) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(15763)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod15763(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod15743) {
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
  const tmp8Result = _mod15801;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod15763(enforceResult, "source")) {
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
  let source = _mod15766(this);
  if (source) {
    const tmpResult = _mod15801;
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
