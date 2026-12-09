// Module ID: 16195
// Function ID: 16196
// Dependencies: [16196, 16144, 16140, 16141, 16160, 16197, 16198, 16163]

// Module 16195
import _mod16140 from "module_16140" /* 16140 */;
import _mod16141 from "module_16141" /* 16141 */;
import _mod16144 from "module_16144" /* 16144 */;
import _mod16160 from "module_16160" /* 16160 */;
import _mod16163 from "module_16163" /* 16163 */;
import _mod16197 from "module_16197" /* 16197 */;
import _mod16198 from "module_16198" /* 16198 */;
import prop from "module_16196" /* 16196 */;

let closure_5 = _mod16144("".slice);
let closure_6 = _mod16144("".replace);
let closure_7 = _mod16144([].join);
let tmp = _mod16140 && !_mod16141(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16160(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16197.CONFIGURABLE && toString.name !== text2;
    _mod16197.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16140) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16160)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16160(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16140) {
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
  const tmp8Result = _mod16198;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16160(enforceResult, "source")) {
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
  let source = _mod16163(this);
  if (source) {
    const tmpResult = _mod16198;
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
