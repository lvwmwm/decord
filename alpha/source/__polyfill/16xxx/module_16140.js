// Module ID: 16140
// Function ID: 16141
// Dependencies: [16141, 16089, 16085, 16086, 16105, 16142, 16143, 16108]

// Module 16140
import _mod16085 from "module_16085" /* 16085 */;
import _mod16086 from "module_16086" /* 16086 */;
import _mod16089 from "module_16089" /* 16089 */;
import _mod16105 from "module_16105" /* 16105 */;
import _mod16108 from "module_16108" /* 16108 */;
import _mod16142 from "module_16142" /* 16142 */;
import _mod16143 from "module_16143" /* 16143 */;
import prop from "module_16141" /* 16141 */;

let closure_5 = _mod16089("".slice);
let closure_6 = _mod16089("".replace);
let closure_7 = _mod16089([].join);
let tmp = _mod16085 && !_mod16086(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16105(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16142.CONFIGURABLE && toString.name !== text2;
    _mod16142.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16085) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16105)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16105(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16085) {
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
  const tmp8Result = _mod16143;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16105(enforceResult, "source")) {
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
  let source = _mod16108(this);
  if (source) {
    const tmpResult = _mod16143;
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
